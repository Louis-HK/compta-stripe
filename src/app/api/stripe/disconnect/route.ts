import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import prisma from '@/lib/prisma'
import { revokeAccess } from '@/lib/stripe'

export async function POST(req: NextRequest) {
  try {
    const session = await getServerSession(authOptions)

    if (!session?.user?.id) {
      return NextResponse.json(
        { error: 'Non authentifié' },
        { status: 401 }
      )
    }

    const stripeAccount = await prisma.stripeAccount.findUnique({
      where: { userId: session.user.id },
    })

    if (!stripeAccount) {
      return NextResponse.json(
        { error: 'Aucun compte Stripe connecté' },
        { status: 404 }
      )
    }

    // Revoke access on Stripe
    try {
      await revokeAccess(stripeAccount.stripeAccountId)
    } catch (err) {
      // Continue even if revoke fails (account might already be disconnected)
      console.error('Revoke error:', err)
    }

    // Delete from database
    await prisma.stripeAccount.delete({
      where: { userId: session.user.id },
    })

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('Disconnect error:', error)
    return NextResponse.json(
      { error: 'Erreur lors de la déconnexion' },
      { status: 500 }
    )
  }
}
