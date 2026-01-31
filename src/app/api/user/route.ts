import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import prisma from '@/lib/prisma'

export async function GET(req: NextRequest) {
  try {
    const session = await getServerSession(authOptions)

    if (!session?.user?.id) {
      return NextResponse.json(
        { error: 'Non authentifié' },
        { status: 401 }
      )
    }

    const user = await prisma.user.findUnique({
      where: { id: session.user.id },
      include: {
        subscription: {
          select: {
            status: true,
            currentPeriodEnd: true,
            cancelAtPeriodEnd: true,
            stripeCustomerId: true,
          },
        },
        stripeAccount: {
          select: {
            stripeAccountId: true,
            connectedAt: true,
            livemode: true,
          },
        },
        _count: {
          select: {
            packs: true,
          },
        },
      },
    })

    if (!user) {
      return NextResponse.json(
        { error: 'Utilisateur non trouvé' },
        { status: 404 }
      )
    }

    const recentPacks = await prisma.pack.findMany({
      where: { userId: session.user.id },
      orderBy: { generatedAt: 'desc' },
      take: 3,
      select: {
        month: true,
        year: true,
        status: true,
        transactionCount: true,
        totalTTC: true,
        generatedAt: true,
      },
    })

    return NextResponse.json({
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        createdAt: user.createdAt,
      },
      subscription: user.subscription ? {
        status: user.subscription.status.toLowerCase(),
        currentPeriodEnd: user.subscription.currentPeriodEnd,
        cancelAtPeriodEnd: user.subscription.cancelAtPeriodEnd,
        isActive: user.subscription.status === 'ACTIVE',
      } : null,
      stripeAccount: user.stripeAccount ? {
        connected: true,
        accountId: user.stripeAccount.stripeAccountId,
        connectedAt: user.stripeAccount.connectedAt,
        livemode: user.stripeAccount.livemode,
      } : {
        connected: false,
      },
      stats: {
        totalPacks: user._count.packs,
        recentPacks: recentPacks.map((p: any) => ({
          month: p.month,
          year: p.year,
          status: p.status.toLowerCase(),
          transactionCount: p.transactionCount,
          totalTTC: Number(p.totalTTC) / 100,
          generatedAt: p.generatedAt,
        })),
      },
    })
  } catch (error) {
    console.error('User info error:', error)
    return NextResponse.json(
      { error: 'Erreur lors de la récupération des informations' },
      { status: 500 }
    )
  }
}

export async function PATCH(req: NextRequest) {
  try {
    const session = await getServerSession(authOptions)

    if (!session?.user?.id) {
      return NextResponse.json(
        { error: 'Non authentifié' },
        { status: 401 }
      )
    }

    const body = await req.json()
    const { name } = body

    if (!name || name.trim().length === 0) {
      return NextResponse.json(
        { error: 'Le nom est requis' },
        { status: 400 }
      )
    }

    const updatedUser = await prisma.user.update({
      where: { id: session.user.id },
      data: { name: name.trim() },
      select: {
        id: true,
        name: true,
        email: true,
      },
    })

    return NextResponse.json({ user: updatedUser })
  } catch (error) {
    console.error('Update user error:', error)
    return NextResponse.json(
      { error: 'Erreur lors de la mise à jour' },
      { status: 500 }
    )
  }
}
