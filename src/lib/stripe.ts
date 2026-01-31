import Stripe from 'stripe'

if (!process.env.STRIPE_SECRET_KEY) {
  throw new Error('STRIPE_SECRET_KEY is not set')
}

export const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  // @ts-ignore
  apiVersion: '2023-10-16',
  typescript: true,
})

// Stripe Connect OAuth URLs
export const getStripeConnectUrl = (state: string) => {
  const params = new URLSearchParams({
    response_type: 'code',
    client_id: process.env.STRIPE_CLIENT_ID!,
    scope: 'read_only',
    state,
    redirect_uri: `${process.env.NEXT_PUBLIC_APP_URL}/api/stripe/callback`,
  })
  
  return `https://connect.stripe.com/oauth/authorize?${params.toString()}`
}

// Exchange authorization code for access token
export const exchangeCodeForToken = async (code: string) => {
  const response = await stripe.oauth.token({
    grant_type: 'authorization_code',
    code,
  })
  
  return response
}

// Refresh access token
export const refreshAccessToken = async (refreshToken: string) => {
  const response = await stripe.oauth.token({
    grant_type: 'refresh_token',
    refresh_token: refreshToken,
  })
  
  return response
}

// Revoke access token
export const revokeAccess = async (stripeAccountId: string) => {
  await stripe.oauth.deauthorize({
    client_id: process.env.STRIPE_CLIENT_ID!,
    stripe_user_id: stripeAccountId,
  })
}

export default stripe
