import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import prisma from '@/lib/prisma'
import fs from 'fs'
import path from 'path'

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
    const packId = searchParams.get('id')
    const month = searchParams.get('month')
    const year = searchParams.get('year')

    let pack

    if (packId) {
      pack = await prisma.pack.findUnique({
        where: { id: packId },
      })
    } else if (month && year) {
      pack = await prisma.pack.findUnique({
        where: {
          userId_month_year: {
            userId: session.user.id,
            month: parseInt(month),
            year: parseInt(year),
          },
        },
      })
    }

    if (!pack) {
      return NextResponse.json(
        { error: 'Pack non trouvé' },
        { status: 404 }
      )
    }

    // Verify ownership
    if (pack.userId !== session.user.id) {
      return NextResponse.json(
        { error: 'Accès non autorisé' },
        { status: 403 }
      )
    }

    if (pack.status !== 'READY' || !pack.zipPath) {
      return NextResponse.json(
        { error: 'Pack non disponible' },
        { status: 400 }
      )
    }

    // Check if file exists
    if (!fs.existsSync(pack.zipPath)) {
      return NextResponse.json(
        { error: 'Fichier non trouvé. Veuillez régénérer le pack.' },
        { status: 404 }
      )
    }

    // Read file
    const fileBuffer = await fs.promises.readFile(pack.zipPath)
    const fileName = path.basename(pack.zipPath)

    // Update download timestamp
    await prisma.pack.update({
      where: { id: pack.id },
      data: { downloadedAt: new Date() },
    })

    // Return file
    return new NextResponse(fileBuffer, {
      headers: {
        'Content-Type': 'application/zip',
        'Content-Disposition': `attachment; filename="${fileName}"`,
        'Content-Length': fileBuffer.length.toString(),
      },
    })
  } catch (error) {
    console.error('Download error:', error)
    return NextResponse.json(
      { error: 'Erreur lors du téléchargement' },
      { status: 500 }
    )
  }
}
