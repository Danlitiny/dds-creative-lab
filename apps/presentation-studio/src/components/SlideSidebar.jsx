
function SlideSidebar({
  slides,
  selectedSlide,
  onSelectSlide,
  onAddSlide,
}) {
  return (
    <aside className="slide-sidebar">
      <h2>Slides</h2>

      <button onClick={onAddSlide}>
        + Add slide
      </button>

      {slides.map((slide, index) => (
        <button
          key={index}
          className={`slide-thumbnail ${
            selectedSlide === index ? 'active' : ''
          }`}
          onClick={() => onSelectSlide(index)}
        >
          <span>Slide {index + 1}</span>
          <strong>{slide.title}</strong>
        </button>
      ))}
    </aside>
  )
}

export default SlideSidebar
