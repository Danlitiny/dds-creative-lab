import { toPng } from 'html-to-image'
import { jsPDF } from 'jspdf'
import pptxgen from 'pptxgenjs'

const waitForFonts = async () => {
  if (document.fonts?.ready) await document.fonts.ready
}

export async function exportSlidePng(element, filename) {
  await waitForFonts()
  const dataUrl = await toPng(element, {
    pixelRatio: 2,
    cacheBust: true,
    backgroundColor: '#ffffff',
  })
  const link = document.createElement('a')
  link.download = filename
  link.href = dataUrl
  link.click()
}

export async function exportPdf(slides, getElement) {
  await waitForFonts()
  const pdf = new jsPDF({ orientation: 'landscape', unit: 'pt', format: [960, 540] })
  for (let index = 0; index < slides.length; index += 1) {
    const element = getElement(slides[index].id)
    if (!element) throw new Error(`Slide ${index + 1} is not ready for PDF export.`)
    const image = await toPng(element, { pixelRatio: 2, cacheBust: true })
    if (index > 0) pdf.addPage([960, 540], 'landscape')
    pdf.addImage(image, 'PNG', 0, 0, 960, 540)
  }
  pdf.save('dds-presentation.pdf')
}

export function exportPowerPoint(slides) {
  const pptx = new pptxgen()
  pptx.layout = 'LAYOUT_WIDE'
  pptx.author = 'Danlitiny Design Studio'
  pptx.subject = 'Presentation created with DDS Presentation Studio'
  pptx.title = 'DDS Presentation'
  pptx.company = 'Danlitiny Design Studio'
  pptx.theme = {
    headFontFace: 'Arial',
    bodyFontFace: 'Arial',
    lang: 'en-US',
  }

  slides.forEach((slide) => {
    const page = pptx.addSlide()
    page.background = { color: slide.background.replace('#', '') }
    const titleAlign = slide.titleAlign || slide.align || 'left'
    const subtitleAlign = slide.subtitleAlign || slide.align || 'left'
    const titleX = titleAlign === 'center' ? 1.05 : titleAlign === 'right' ? 2.2 : 0.85
    const subtitleX = subtitleAlign === 'center' ? 1.05 : subtitleAlign === 'right' ? 2.2 : 0.85
    const titleW = titleAlign === 'center' ? 11.2 : 10.2
    const subtitleW = subtitleAlign === 'center' ? 11.2 : 10.2
    if (slide.eyebrow) {
      page.addText(slide.eyebrow, {
        x: titleX, y: 0.9, w: titleW, h: 0.3, fontFace: slide.subtitleFont,
        fontSize: 10, bold: true, color: slide.accentColor.replace('#', ''),
        charSpacing: 1.5, align: titleAlign,
      })
    }
    page.addText(slide.title, {
      x: titleX, y: 1.65, w: titleW, h: 2.0, fontFace: slide.titleFont,
      fontSize: Math.min(slide.titleSize * 0.48, 34),
      bold: Number(slide.titleWeight) >= 600,
      color: slide.titleColor.replace('#', ''), align: titleAlign,
      breakLine: false, valign: 'mid', margin: 0.04,
      fit: 'shrink',
    })
    page.addText(slide.subtitle, {
      x: subtitleX, y: 3.85, w: subtitleW, h: 1.0, fontFace: slide.subtitleFont,
      fontSize: Math.min(slide.subtitleSize * 0.48, 18),
      bold: Number(slide.subtitleWeight) >= 600,
      color: slide.subtitleColor.replace('#', ''), align: subtitleAlign,
      valign: 'top', margin: 0.04, fit: 'shrink',
    })
  })
  return pptx.writeFile({ fileName: 'dds-presentation.pptx' })
}