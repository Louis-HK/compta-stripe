import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import prisma from '@/lib/prisma'
import { fetchStripeTransactions } from '@/services/stripe-data'
import { generatePackZip } from '@/services/document-generator'
import path from 'path'

export async function POST(req: NextRequest) {
  try {
    const session = await getServerSession(authOptions)

    if (!session?.user?.id) {
      return NextResponse.json(
        { error: 'Non authentifié' },
        { status: 401 }
      )
    }

    const body = await req.json()
    const { month, year } = body

    // Validate input
    if (!month || !year || month < 1 || month > 12) {
      return NextResponse.json(
        { error: 'Mois ou année invalide' },
        { status: 400 }
      )
    }

    // Check if user has active subscription
    const subscription = await prisma.subscription.findUnique({
      where: { userId: session.user.id },
    })

    if (!subscription || subscription.status !== 'ACTIVE') {
      return NextResponse.json(
        { error: 'Abonnement inactif. Veuillez souscrire pour générer des packs.' },
        { status: 403 }
      )
    }

    // Check if Stripe account is connected
    const stripeAccount = await prisma.stripeAccount.findUnique({
      where: { userId: session.user.id },
    })

    if (!stripeAccount) {
      return NextResponse.json(
        { error: 'Veuillez connecter votre compte Stripe' },
        { status: 400 }
      )
    }

    // Check if pack already exists
    let pack = await prisma.pack.findUnique({
      where: {
        userId_month_year: {
          userId: session.user.id,
          month,
          year,
        },
      },
    })

    // If pack is being generated, return current status
    if (pack?.status === 'GENERATING') {
      return NextResponse.json({
        status: 'generating',
        message: 'Génération en cours...',
        packId: pack.id,
      })
    }

    // Create or update pack record
    if (!pack) {
      pack = await prisma.pack.create({
        data: {
          userId: session.user.id,
          month,
          year,
          status: 'GENERATING',
        },
      })
    } else {
      pack = await prisma.pack.update({
        where: { id: pack.id },
        data: { status: 'GENERATING' },
      })
    }

    try {
      // Fetch transactions from Stripe
      const transactionData = await fetchStripeTransactions(session.user.id, month, year)

      // Generate ZIP package
      const storagePath = process.env.STORAGE_PATH || './storage/packs'
      const userFolder = path.join(storagePath, session.user.id)
      const zipPath = await generatePackZip(
        {
          month,
          year,
          ...transactionData,
        },
        userFolder
      )

      // Save transactions to database
      await prisma.transaction.deleteMany({
        where: { packId: pack.id },
      })

      if (transactionData.transactions.length > 0) {
        await prisma.transaction.createMany({
          data: transactionData.transactions.map(t => ({
            packId: pack!.id,
            stripeChargeId: t.stripeChargeId,
            stripePaymentId: t.stripePaymentId,
            date: t.date,
            description: t.description,
            customerName: t.customerName,
            customerEmail: t.customerEmail,
            amountTTC: t.amountTTC,
            amountHT: t.amountHT,
            amountTVA: t.amountTVA,
            stripeFee: t.stripeFee,
            stripeFeeVAT: t.stripeFeeVAT,
            currency: t.currency,
            paymentMethod: t.paymentMethod,
            status: t.status,
          })),
        })
      }

      // Update pack with results
      const updatedPack = await prisma.pack.update({
        where: { id: pack.id },
        data: {
          status: 'READY',
          transactionCount: transactionData.transactions.length,
          totalHT: transactionData.totalHT,
          totalTVA: transactionData.totalTVA,
          totalTTC: transactionData.totalTTC,
          totalFees: transactionData.totalFees,
          totalFeesVAT: transactionData.totalFeesVAT,
          zipPath,
          generatedAt: new Date(),
        },
      })

      return NextResponse.json({
        status: 'ready',
        message: 'Pack généré avec succès',
        pack: {
          id: updatedPack.id,
          month,
          year,
          transactionCount: transactionData.transactions.length,
          totalHT: transactionData.totalHT / 100,
          totalTVA: transactionData.totalTVA / 100,
          totalTTC: transactionData.totalTTC / 100,
          totalFees: transactionData.totalFees / 100,
          generatedAt: updatedPack.generatedAt,
        },
      })
    } catch (error) {
      // Update pack status to error
      await prisma.pack.update({
        where: { id: pack.id },
        data: { status: 'ERROR' },
      })

      throw error
    }
  } catch (error) {
    console.error('Pack generation error:', error)
    return NextResponse.json(
      { error: 'Erreur lors de la génération du pack' },
      { status: 500 }
    )
  }
}
