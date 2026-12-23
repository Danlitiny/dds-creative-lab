
function SlidePreview({ slide, selectedSlide, totalSlides }) {
  return (
    <section className="slide-workspace">
      <div
        className="slide-preview"
        style={{ backgroundColor: slide.background }}
      >
        <h2
  style={{
    fontSize: `${slide.fontSize}px`,
    fontWeight: slide.fontWeight,
    textAlign: slide.textAlign,
    fontFamily: slide.titleFontFamily,
  }}
>
  {slide.title}
</h2>
       <p
  style={{
    fontSize: `${slide.subtitleFontSize}px`,
    fontWeight: slide.subtitleFontWeight,
    textAlign: slide.subtitleTextAlign,
    color: slide.subtitleColor,
    fontFamily: slide.subtitleFontFamily,
  }}
>
  {slide.subtitle}
</p>
      </div>

      <p className="slide-counter">
        Slide {selectedSlide + 1} of {totalSlides}
      </p>
    </section>
  )
}

export default SlidePreview
