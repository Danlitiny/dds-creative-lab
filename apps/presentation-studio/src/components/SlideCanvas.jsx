import { forwardRef } from 'react'

const SlideCanvas = forwardRef(function SlideCanvas({ slide, pageNumber, total }, ref) {
  const titleAlign = slide.titleAlign || slide.align || 'left'
  const subtitleAlign = slide.subtitleAlign || slide.align || 'left'
  const alignmentStyle = (alignment) => ({
    textAlign: alignment,
    marginLeft: alignment === 'center' || alignment === 'right' ? 'auto' : 0,
    marginRight: alignment === 'center' ? 'auto' : 0,
  })

  return (
    <article
      ref={ref}
      className={`slide-canvas layout-${slide.layout || 'minimal'}`}
      style={{
        backgroundColor: slide.background,
        color: slide.titleColor,
      }}
    >
      <div className={`slide-content align-${slide.align}`}>
        {slide.eyebrow && (
          <p className="slide-eyebrow" style={{ color: slide.accentColor, textAlign: titleAlign }}>
            {slide.eyebrow}
          </p>
        )}
        <h1
          style={{
            color: slide.titleColor,
            fontFamily: slide.titleFont,
            fontSize: `${slide.titleSize}px`,
            fontWeight: slide.titleWeight,
            ...alignmentStyle(titleAlign),
          }}
        >
          {slide.title}
        </h1>
        <p
          className="slide-subtitle"
          style={{
            color: slide.subtitleColor,
            fontFamily: slide.subtitleFont,
            fontSize: `${slide.subtitleSize}px`,
            fontWeight: slide.subtitleWeight,
            ...alignmentStyle(subtitleAlign),
          }}
        >
          {slide.subtitle}
        </p>
      </div>
      <div className="slide-pagination">{String(pageNumber).padStart(2, '0')} / {String(total).padStart(2, '0')}</div>
    </article>
  )
})

export default SlideCanvas