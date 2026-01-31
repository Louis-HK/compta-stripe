import { NextRequest, NextResponse } from 'next/server'
import { exchangeCodeForToken } from '@/lib/stripe'
import prisma from '@/lib/prisma'

export async function GET(req: NextRequest) {
  try {
    const searchParams = req.nextUrl.searchParams
    const code = searchParams.get('code')
    const state = searchParams.get('state')
    const error = searchParams.get('error')
    const errorDescription = searchParams.get('error_description')

    // Handle user cancellation or error
    if (error) {
      console.error('Stripe OAuth error:', error, errorDescription)
      return NextResponse.redirect(
        `${process.env.NEXT_PUBLIC_APP_URL}/dashboard?error=stripe_oauth_${error}`
      )
    }

    if (!code || !state) {
      return NextResponse.redirect(
        `${process.env.NEXT_PUBLIC_APP_URL}/dashboard?error=missing_params`
      )
    }

    // Verify state token
    const storedState = req.cookies.get('stripe_oauth_state')?.value
    const userId = req.cookies.get('stripe_oauth_user')?.value

    if (!storedState || storedState !== state) {
      return NextResponse.redirect(
        `${process.env.NEXT_PUBLIC_APP_URL}/dashboard?error=invalid_state`
      )
    }

    if (!userId) {
      return NextResponse.redirect(
        `${process.env.NEXT_PUBLIC_APP_URL}/dashboard?error=missing_user`
      )
    }

    // Exchange code for access token
    const tokenResponse = await exchangeCodeForToken(code)

    if (!tokenResponse.stripe_user_id) {
      throw new Error('No stripe_user_id in response')
    }

    // Check if this Stripe account is already connected to another user
    const existingConnection = await prisma.stripeAccount.findUnique({
      where: { stripeAccountId: tokenResponse.stripe_user_id },
    })

    if (existingConnection && existingConnection.userId !== userId) {
      return NextResponse.redirect(
        `${process.env.NEXT_PUBLIC_APP_URL}/dashboard?error=stripe_already_connected`
      )
    }

    // Upsert Stripe account connection
    await prisma.stripeAccount.upsert({
      where: { userId },
      update: {
        stripeAccountId: tokenResponse.stripe_user_id,
        accessToken: tokenResponse.access_token!,
        refreshToken: tokenResponse.refresh_token || null,
        tokenType: tokenResponse.token_type || null,
        scope: tokenResponse.scope || null,
        livemode: tokenResponse.livemode || false,
        updatedAt: new Date(),
      },
      create: {
        userId,
        stripeAccountId: tokenResponse.stripe_user_id,
        accessToken: tokenResponse.access_token!,
        refreshToken: tokenResponse.refresh_token || null,
        tokenType: tokenResponse.token_type || null,
        scope: tokenResponse.scope || null,
        livemode: tokenResponse.livemode || false,
      },
    })

    // Clear OAuth cookies
    const response = NextResponse.redirect(
      `${process.env.NEXT_PUBLIC_APP_URL}/dashboard?stripe_connected=true`
    )
    
    response.cookies.delete('stripe_oauth_state')
    response.cookies.delete('stripe_oauth_user')

    return response
  } catch (error) {
    console.error('Stripe callback error:', error)
    return NextResponse.redirect(
      `${process.env.NEXT_PUBLIC_APP_URL}/dashboard?error=stripe_callback_failed`
    )
  }
}
