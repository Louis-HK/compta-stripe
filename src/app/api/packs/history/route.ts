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

    const searchParams = req.nextUrl.searchParams
    const limit = parseInt(searchParams.get('limit') || '10')
    const page = parseInt(searchParams.get('page') || '1')
    const skip = (page - 1) * limit

    // Get packs
    const [packs, total] = await Promise.all([
      prisma.pack.findMany({
        where: { userId: session.user.id },
        orderBy: [
          { year: 'desc' },
          { month: 'desc' },
        ],
        take: limit,
        skip,
        select: {
          id: true,
          month: true,
          year: true,
          status: true,
          transactionCount: true,
          totalHT: true,
          totalTVA: true,
          totalTTC: true,
          totalFees: true,
          generatedAt: true,
          downloadedAt: true,
        },
      }),
      prisma.pack.count({
        where: { userId: session.user.id },
      }),
    ])

    // Format packs
    const formattedPacks = packs.map((pack: any) => ({
      id: pack.id,
      month: pack.month,
      year: pack.year,
      status: pack.status.toLowerCase(),
      transactionCount: pack.transactionCount,
      totalHT: Number(pack.totalHT) / 100,
      totalTVA: Number(pack.totalTVA) / 100,
      totalTTC: Number(pack.totalTTC) / 100,
      totalFees: Number(pack.totalFees) / 100,
      generatedAt: pack.generatedAt,
      downloadedAt: pack.downloadedAt,
    }))

    return NextResponse.json({
      packs: formattedPacks,
      pagination: {
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit),
      },
    })
  } catch (error) {
    console.error('History error:', error)
    return NextResponse.json(
      { error: 'Erreur lors de la récupération de l\'historique' },
      { status: 500 }
    )
  }
}
