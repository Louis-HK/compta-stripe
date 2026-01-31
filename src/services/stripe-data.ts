import Stripe from 'stripe'
import prisma from '@/lib/prisma'

interface Transaction {
  stripeChargeId: string
  stripePaymentId: string | null
  date: Date
  description: string | null
  customerName: string | null
  customerEmail: string | null
  amountTTC: number
  amountHT: number
  amountTVA: number
  stripeFee: number
  stripeFeeVAT: number
  currency: string
  paymentMethod: string | null
  status: string
}

interface FetchTransactionsResult {
  transactions: Transaction[]
  totalHT: number
  totalTVA: number
  totalTTC: number
  totalFees: number
  totalFeesVAT: number
}

const TVA_RATE = 0.20 // 20% TVA rate

export async function fetchStripeTransactions(
  userId: string,
  month: number,
  year: number
): Promise<FetchTransactionsResult> {
  // Get user's Stripe account
  const stripeAccount = await prisma.stripeAccount.findUnique({
    where: { userId },
  })

  if (!stripeAccount) {
    throw new Error('Compte Stripe non connecté')
  }

  // Create Stripe client with user's access token
  const userStripe = new Stripe(stripeAccount.accessToken, {
    // @ts-ignore
    apiVersion: '2023-10-16',
  })

  // Calculate date range for the month
  const startDate = new Date(year, month - 1, 1)
  const endDate = new Date(year, month, 0, 23, 59, 59)
  
  const startTimestamp = Math.floor(startDate.getTime() / 1000)
  const endTimestamp = Math.floor(endDate.getTime() / 1000)

  // Fetch all charges for the month
  const charges: Stripe.Charge[] = []
  let hasMore = true
  let startingAfter: string | undefined

  while (hasMore) {
    const response = await userStripe.charges.list({
      created: {
        gte: startTimestamp,
        lte: endTimestamp,
      },
      limit: 100,
      starting_after: startingAfter,
      expand: ['data.balance_transaction', 'data.customer'],
    })

    charges.push(...response.data)
    hasMore = response.has_more
    
    if (response.data.length > 0) {
      startingAfter = response.data[response.data.length - 1].id
    }
  }

  // Process charges
  const transactions: Transaction[] = []
  let totalHT = 0
  let totalTVA = 0
  let totalTTC = 0
  let totalFees = 0
  let totalFeesVAT = 0

  for (const charge of charges) {
    // Only process succeeded charges
    if (charge.status !== 'succeeded') continue

    // Get balance transaction for fees
    const balanceTransaction = charge.balance_transaction as Stripe.BalanceTransaction | null
    
    const amountTTC = charge.amount // Amount in cents
    const amountHT = Math.round(amountTTC / (1 + TVA_RATE))
    const amountTVA = amountTTC - amountHT

    // Stripe fees (with VAA)
    const stripeFee = balanceTransaction?.fee || 0
    const stripeFeeVAT = Math.round(stripeFee * TVA_RATE / (1 + TVA_RATE))

    // Get customer info
    const customer = charge.customer as Stripe.Customer | null
    
    transactions.push({
      stripeChargeId: charge.id,
      stripePaymentId: charge.payment_intent as string | null,
      date: new Date(charge.created * 1000),
      description: charge.description,
      customerName: customer?.name || charge.billing_details?.name || null,
      customerEmail: customer?.email || charge.billing_details?.email || null,
      amountTTC,
      amountHT,
      amountTVA,
      stripeFee,
      stripeFeeVAT,
      currency: charge.currency,
      paymentMethod: charge.payment_method_details?.type || null,
      status: charge.status,
    })

    totalTTC += amountTTC
    totalHT += amountHT
    totalTVA += amountTVA
    totalFees += stripeFee
    totalFeesVAT += stripeFeeVAT
  }

  // Sort by date
  transactions.sort((a, b) => a.date.getTime() - b.date.getTime())

  return {
    transactions,
    totalHT,
    totalTVA,
    totalTTC,
    totalFees,
    totalFeesVAT,
  }
}

// Fetch refunds for the month
export async function fetchStripeRefunds(
  userId: string,
  month: number,
  year: number
) {
  const stripeAccount = await prisma.stripeAccount.findUnique({
    where: { userId },
  })

  if (!stripeAccount) {
    throw new Error('Compte Stripe non connecté')
  }

  const userStripe = new Stripe(stripeAccount.accessToken, {
    // @ts-ignore
    apiVersion: '2023-10-16',
  })

  const startDate = new Date(year, month - 1, 1)
  const endDate = new Date(year, month, 0, 23, 59, 59)
  
  const refunds: Stripe.Refund[] = []
  let hasMore = true
  let startingAfter: string | undefined

  while (hasMore) {
    const response = await userStripe.refunds.list({
      created: {
        gte: Math.floor(startDate.getTime() / 1000),
        lte: Math.floor(endDate.getTime() / 1000),
      },
      limit: 100,
      starting_after: startingAfter,
    })

    refunds.push(...response.data)
    hasMore = response.has_more
    
    if (response.data.length > 0) {
      startingAfter = response.data[response.data.length - 1].id
    }
  }

  return refunds
}
