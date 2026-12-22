
function PropertiesPanel({ slide, onUpdate }) {
  return (
    <aside className="properties-panel">
      <h2>Properties</h2>

      <label>Slide title</label>
      <input
        type="text"
        value={slide.title}
        onChange={(event) => onUpdate('title', event.target.value)}
      />

      <label>Slide subtitle</label>
      <textarea
        value={slide.subtitle}
        onChange={(event) => onUpdate('subtitle', event.target.value)}
        rows={4}
      />
      <label>Background colour</label>

<input
  type="color"
  value={slide.background}
  onChange={(event) => onUpdate('background', event.target.value)}
/>
    </aside>
  )
}

export default PropertiesPanel
