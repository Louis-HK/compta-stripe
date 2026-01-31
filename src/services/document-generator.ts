import ExcelJS from 'exceljs'
import PDFDocument from 'pdfkit'
import archiver from 'archiver'
import fs from 'fs'
import path from 'path'

interface Transaction {
  stripeChargeId: string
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

interface PackData {
  month: number
  year: number
  transactions: Transaction[]
  totalHT: number
  totalTVA: number
  totalTTC: number
  totalFees: number
  totalFeesVAT: number
}

const MONTHS_FR = [
  'Janvier', 'Février', 'Mars', 'Avril', 'Mai', 'Juin',
  'Juillet', 'Août', 'Septembre', 'Octobre', 'Novembre', 'Décembre'
]

// Format cents to euros
function formatAmount(cents: number): string {
  return (cents / 100).toFixed(2).replace('.', ',')
}

function formatDate(date: Date): string {
  return date.toLocaleDateString('fr-FR', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
  })
}

// ==========================================
// CSV Generation
// ==========================================

export function generateJournalCSV(data: PackData): string {
  const headers = ['Date', 'Référence', 'Client', 'Email', 'Description', 'HT (€)', 'TVA (€)', 'TTC (€)', 'Moyen de paiement']
  
  const rows = data.transactions.map(t => [
    formatDate(t.date),
    t.stripeChargeId,
    t.customerName || '',
    t.customerEmail || '',
    t.description || '',
    formatAmount(t.amountHT),
    formatAmount(t.amountTVA),
    formatAmount(t.amountTTC),
    t.paymentMethod || 'Stripe',
  ])

  // Add totals row
  rows.push([
    'TOTAL',
    '',
    '',
    '',
    '',
    formatAmount(data.totalHT),
    formatAmount(data.totalTVA),
    formatAmount(data.totalTTC),
    '',
  ])

  const csvContent = [headers, ...rows]
    .map(row => row.map(cell => `"${cell}"`).join(';'))
    .join('\n')

  // Add BOM for Excel compatibility
  return '\ufeff' + csvContent
}

export function generateTVASummaryCSV(data: PackData): string {
  const period = `${MONTHS_FR[data.month - 1]} ${data.year}`
  
  const content = [
    ['Résumé TVA', period],
    [''],
    ['Libellé', 'Montant (€)'],
    ['Total HT', formatAmount(data.totalHT)],
    ['TVA collectée (20%)', formatAmount(data.totalTVA)],
    ['Total TTC', formatAmount(data.totalTTC)],
    [''],
    ['Nombre de transactions', data.transactions.length.toString()],
    [''],
    ['Document préparatoire - ne constitue pas une déclaration fiscale'],
  ]

  return '\ufeff' + content.map(row => row.map(cell => `"${cell}"`).join(';')).join('\n')
}

export function generateFeesCSV(data: PackData): string {
  const period = `${MONTHS_FR[data.month - 1]} ${data.year}`
  const feesHT = data.totalFees - data.totalFeesVAT
  
  const content = [
    ['Rapport des frais Stripe', period],
    [''],
    ['Libellé', 'Montant (€)'],
    ['Frais Stripe HT', formatAmount(feesHT)],
    ['TVA sur frais (20%)', formatAmount(data.totalFeesVAT)],
    ['Frais Stripe TTC', formatAmount(data.totalFees)],
    [''],
    ['Montant déductible (HT)', formatAmount(feesHT)],
  ]

  return '\ufeff' + content.map(row => row.map(cell => `"${cell}"`).join(';')).join('\n')
}

// ==========================================
// Excel Generation
// ==========================================

export async function generateJournalExcel(data: PackData): Promise<Buffer> {
  const workbook = new ExcelJS.Workbook()
  workbook.creator = 'Compta Stripe'
  workbook.created = new Date()

  const sheet = workbook.addWorksheet('Journal des encaissements')

  // Title
  sheet.mergeCells('A1:I1')
  const titleCell = sheet.getCell('A1')
  titleCell.value = `Journal des encaissements - ${MONTHS_FR[data.month - 1]} ${data.year}`
  titleCell.font = { bold: true, size: 14 }
  titleCell.alignment = { horizontal: 'center' }

  // Headers
  sheet.addRow([])
  const headerRow = sheet.addRow(['Date', 'Référence', 'Client', 'Email', 'Description', 'HT (€)', 'TVA (€)', 'TTC (€)', 'Paiement'])
  headerRow.font = { bold: true }
  headerRow.fill = {
    type: 'pattern',
    pattern: 'solid',
    fgColor: { argb: 'FF635BFF' },
  }
  headerRow.font = { bold: true, color: { argb: 'FFFFFFFF' } }

  // Data rows
  data.transactions.forEach(t => {
    sheet.addRow([
      formatDate(t.date),
      t.stripeChargeId,
      t.customerName || '',
      t.customerEmail || '',
      t.description || '',
      (t.amountHT / 100).toFixed(2),
      (t.amountTVA / 100).toFixed(2),
      (t.amountTTC / 100).toFixed(2),
      t.paymentMethod || 'Stripe',
    ])
  })

  // Totals row
  sheet.addRow([])
  const totalsRow = sheet.addRow([
    'TOTAL',
    '',
    '',
    '',
    '',
    (data.totalHT / 100).toFixed(2),
    (data.totalTVA / 100).toFixed(2),
    (data.totalTTC / 100).toFixed(2),
    '',
  ])
  totalsRow.font = { bold: true }
  totalsRow.fill = {
    type: 'pattern',
    pattern: 'solid',
    fgColor: { argb: 'FFE8E8E8' },
  }

  // Set column widths
  sheet.columns = [
    { width: 12 }, // Date
    { width: 20 }, // Référence
    { width: 25 }, // Client
    { width: 30 }, // Email
    { width: 30 }, // Description
    { width: 12 }, // HT
    { width: 12 }, // TVA
    { width: 12 }, // TTC
    { width: 12 }, // Paiement
  ]

  // Format number columns
  for (let i = 4; i <= sheet.rowCount; i++) {
    ['F', 'G', 'H'].forEach(col => {
      const cell = sheet.getCell(`${col}${i}`)
      cell.numFmt = '#,##0.00'
    })
  }

  return Buffer.from(await workbook.xlsx.writeBuffer())
}

export async function generateTVASummaryExcel(data: PackData): Promise<Buffer> {
  const workbook = new ExcelJS.Workbook()
  const sheet = workbook.addWorksheet('Résumé TVA')

  // Title
  sheet.mergeCells('A1:B1')
  const titleCell = sheet.getCell('A1')
  titleCell.value = `Résumé TVA - ${MONTHS_FR[data.month - 1]} ${data.year}`
  titleCell.font = { bold: true, size: 14 }

  sheet.addRow([])
  sheet.addRow(['Libellé', 'Montant (€)'])
  sheet.getRow(3).font = { bold: true }

  sheet.addRow(['Total HT', (data.totalHT / 100).toFixed(2)])
  sheet.addRow(['TVA collectée (20%)', (data.totalTVA / 100).toFixed(2)])
  sheet.addRow(['Total TTC', (data.totalTTC / 100).toFixed(2)])
  sheet.addRow([])
  sheet.addRow(['Nombre de transactions', data.transactions.length])

  sheet.addRow([])
  sheet.addRow(['Document préparatoire - ne constitue pas une déclaration fiscale'])
  sheet.getRow(10).font = { italic: true, color: { argb: 'FF888888' } }

  sheet.columns = [{ width: 30 }, { width: 20 }]

  return Buffer.from(await workbook.xlsx.writeBuffer())
}

export async function generateFeesExcel(data: PackData): Promise<Buffer> {
  const workbook = new ExcelJS.Workbook()
  const sheet = workbook.addWorksheet('Frais Stripe')

  const feesHT = data.totalFees - data.totalFeesVAT

  sheet.mergeCells('A1:B1')
  const titleCell = sheet.getCell('A1')
  titleCell.value = `Rapport des frais Stripe - ${MONTHS_FR[data.month - 1]} ${data.year}`
  titleCell.font = { bold: true, size: 14 }

  sheet.addRow([])
  sheet.addRow(['Libellé', 'Montant (€)'])
  sheet.getRow(3).font = { bold: true }

  sheet.addRow(['Frais Stripe HT', (feesHT / 100).toFixed(2)])
  sheet.addRow(['TVA sur frais (20%)', (data.totalFeesVAT / 100).toFixed(2)])
  sheet.addRow(['Frais Stripe TTC', (data.totalFees / 100).toFixed(2)])
  sheet.addRow([])
  sheet.addRow(['Montant déductible (HT)', (feesHT / 100).toFixed(2)])
  sheet.getRow(8).font = { bold: true }

  sheet.columns = [{ width: 30 }, { width: 20 }]

  return Buffer.from(await workbook.xlsx.writeBuffer())
}

// ==========================================
// PDF Generation
// ==========================================

export async function generateJournalPDF(data: PackData): Promise<Buffer> {
  return new Promise((resolve, reject) => {
    const doc = new PDFDocument({ margin: 40, size: 'A4', layout: 'landscape' })
    const chunks: Buffer[] = []

    doc.on('data', chunk => chunks.push(chunk))
    doc.on('end', () => resolve(Buffer.concat(chunks)))
    doc.on('error', reject)

    // Title
    doc.fontSize(18).font('Helvetica-Bold')
       .text(`Journal des encaissements`, { align: 'center' })
    doc.fontSize(14).font('Helvetica')
       .text(`${MONTHS_FR[data.month - 1]} ${data.year}`, { align: 'center' })
    doc.moveDown()

    // Table header
    const startY = doc.y
    const colWidths = [70, 90, 120, 80, 80, 80, 80]
    const headers = ['Date', 'Référence', 'Client', 'HT (€)', 'TVA (€)', 'TTC (€)', 'Paiement']

    doc.fontSize(10).font('Helvetica-Bold')
    let x = 40
    headers.forEach((header, i) => {
      doc.text(header, x, startY, { width: colWidths[i] })
      x += colWidths[i]
    })

    doc.moveTo(40, startY + 15).lineTo(760, startY + 15).stroke()
    doc.moveDown()

    // Data rows
    doc.font('Helvetica').fontSize(9)
    let y = doc.y

    data.transactions.forEach((t, index) => {
      if (y > 500) {
        doc.addPage()
        y = 40
      }

      x = 40
      const row = [
        formatDate(t.date),
        t.stripeChargeId.slice(0, 12) + '...',
        (t.customerName || '').slice(0, 20),
        formatAmount(t.amountHT),
        formatAmount(t.amountTVA),
        formatAmount(t.amountTTC),
        t.paymentMethod || 'Stripe',
      ]

      row.forEach((cell, i) => {
        doc.text(cell, x, y, { width: colWidths[i] })
        x += colWidths[i]
      })

      y += 15
    })

    // Totals
    doc.moveDown()
    doc.font('Helvetica-Bold').fontSize(10)
    doc.text(`Total: ${formatAmount(data.totalHT)} € HT | ${formatAmount(data.totalTVA)} € TVA | ${formatAmount(data.totalTTC)} € TTC`)
    doc.text(`${data.transactions.length} transactions`)

    // Footer
    doc.fontSize(8).font('Helvetica')
       .text('Document préparatoire - ne constitue pas une déclaration fiscale', 40, 560, { align: 'center' })
       .text('Généré par Compta Stripe - operium.store', { align: 'center' })

    doc.end()
  })
}

export async function generateTVASummaryPDF(data: PackData): Promise<Buffer> {
  return new Promise((resolve, reject) => {
    const doc = new PDFDocument({ margin: 50, size: 'A4' })
    const chunks: Buffer[] = []

    doc.on('data', chunk => chunks.push(chunk))
    doc.on('end', () => resolve(Buffer.concat(chunks)))
    doc.on('error', reject)

    // Title
    doc.fontSize(20).font('Helvetica-Bold')
       .text('Résumé TVA', { align: 'center' })
    doc.fontSize(14).font('Helvetica')
       .text(`${MONTHS_FR[data.month - 1]} ${data.year}`, { align: 'center' })
    doc.moveDown(2)

    // Summary box
    const boxY = doc.y
    doc.rect(50, boxY, 495, 150).stroke()

    doc.fontSize(12).font('Helvetica')
    doc.text('Total HT:', 70, boxY + 30)
    doc.font('Helvetica-Bold').text(`${formatAmount(data.totalHT)} €`, 300, boxY + 30, { align: 'right', width: 220 })

    doc.font('Helvetica').text('TVA collectée (20%):', 70, boxY + 60)
    doc.font('Helvetica-Bold').text(`${formatAmount(data.totalTVA)} €`, 300, boxY + 60, { align: 'right', width: 220 })

    doc.moveTo(70, boxY + 85).lineTo(525, boxY + 85).stroke()

    doc.font('Helvetica').text('Total TTC:', 70, boxY + 100)
    doc.fontSize(14).font('Helvetica-Bold').text(`${formatAmount(data.totalTTC)} €`, 300, boxY + 100, { align: 'right', width: 220 })

    doc.moveDown(4)
    doc.fontSize(10).font('Helvetica')
       .text(`Nombre de transactions: ${data.transactions.length}`)

    // Warning
    doc.moveDown(4)
    doc.rect(50, doc.y, 495, 40).fillAndStroke('#FFF3CD', '#FFC107')
    doc.fillColor('#856404').fontSize(10)
       .text('⚠️ Document préparatoire - ne constitue pas une déclaration fiscale.', 60, doc.y - 30)
       .text('Doit être validé par un professionnel comptable.', 60, doc.y + 5)

    // Footer
    doc.fillColor('#666666').fontSize(8)
       .text('Généré par Compta Stripe - operium.store', 50, 750, { align: 'center' })

    doc.end()
  })
}

export async function generateFeesPDF(data: PackData): Promise<Buffer> {
  return new Promise((resolve, reject) => {
    const doc = new PDFDocument({ margin: 50, size: 'A4' })
    const chunks: Buffer[] = []

    doc.on('data', chunk => chunks.push(chunk))
    doc.on('end', () => resolve(Buffer.concat(chunks)))
    doc.on('error', reject)

    const feesHT = data.totalFees - data.totalFeesVAT

    // Title
    doc.fontSize(20).font('Helvetica-Bold')
       .text('Rapport des frais Stripe', { align: 'center' })
    doc.fontSize(14).font('Helvetica')
       .text(`${MONTHS_FR[data.month - 1]} ${data.year}`, { align: 'center' })
    doc.moveDown(2)

    // Summary
    doc.fontSize(12).font('Helvetica')
    doc.text('Frais Stripe HT:')
    doc.font('Helvetica-Bold').text(`${formatAmount(feesHT)} €`, { align: 'right' })
    doc.moveDown()

    doc.font('Helvetica').text('TVA sur frais (20%):')
    doc.font('Helvetica-Bold').text(`${formatAmount(data.totalFeesVAT)} €`, { align: 'right' })
    doc.moveDown()

    doc.moveTo(50, doc.y).lineTo(545, doc.y).stroke()
    doc.moveDown()

    doc.font('Helvetica').text('Frais Stripe TTC:')
    doc.fontSize(14).font('Helvetica-Bold').text(`${formatAmount(data.totalFees)} €`, { align: 'right' })
    doc.moveDown(2)

    // Deductible amount
    doc.rect(50, doc.y, 495, 50).fillAndStroke('#D4EDDA', '#28A745')
    doc.fillColor('#155724').fontSize(12)
       .text(`Montant déductible (HT): ${formatAmount(feesHT)} €`, 60, doc.y - 35)

    // Footer
    doc.fillColor('#666666').fontSize(8)
       .text('Généré par Compta Stripe - operium.store', 50, 750, { align: 'center' })

    doc.end()
  })
}

// ==========================================
// ZIP Package Generation
// ==========================================

export async function generatePackZip(
  data: PackData,
  outputPath: string
): Promise<string> {
  const period = `${data.year}-${String(data.month).padStart(2, '0')}`
  const zipFileName = `pack-${period}.zip`
  const zipPath = path.join(outputPath, zipFileName)

  // Ensure directory exists
  await fs.promises.mkdir(outputPath, { recursive: true })

  return new Promise(async (resolve, reject) => {
    const output = fs.createWriteStream(zipPath)
    const archive = archiver('zip', { zlib: { level: 9 } })

    output.on('close', () => resolve(zipPath))
    archive.on('error', reject)

    archive.pipe(output)

    // Generate all documents
    const folderName = period

    // Journal des encaissements
    archive.append(generateJournalCSV(data), { name: `${folderName}/journal-encaissements.csv` })
    archive.append(await generateJournalExcel(data), { name: `${folderName}/journal-encaissements.xlsx` })
    archive.append(await generateJournalPDF(data), { name: `${folderName}/journal-encaissements.pdf` })

    // Résumé TVA
    archive.append(generateTVASummaryCSV(data), { name: `${folderName}/resume-tva.csv` })
    archive.append(await generateTVASummaryExcel(data), { name: `${folderName}/resume-tva.xlsx` })
    archive.append(await generateTVASummaryPDF(data), { name: `${folderName}/resume-tva.pdf` })

    // Frais Stripe
    archive.append(generateFeesCSV(data), { name: `${folderName}/frais-stripe.csv` })
    archive.append(await generateFeesExcel(data), { name: `${folderName}/frais-stripe.xlsx` })
    archive.append(await generateFeesPDF(data), { name: `${folderName}/frais-stripe.pdf` })

    await archive.finalize()
  })
}
