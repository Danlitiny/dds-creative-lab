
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
      <label>Title font size</label>
      <label>Title font weight</label>
<select
  value={slide.fontWeight}
  onChange={(event) =>
    onUpdate('fontWeight', Number(event.target.value))
  }
>
  <option value={400}>Regular</option>
  <option value={500}>Medium</option>
  <option value={600}>Semi-bold</option>
  <option value={700}>Bold</option>
</select>

<label>Title alignment</label>
<select
  value={slide.textAlign}
  onChange={(event) =>
    onUpdate('textAlign', event.target.value)
  }
>
  <option value="left">Left</option>
  <option value="center">Centre</option>
  <option value="right">Right</option>
</select>

<input
  type="number"
  min="12"
  max="100"
  value={slide.fontSize}
  onChange={(event) =>
    onUpdate('fontSize', Number(event.target.value))
  }
/>

<input
  type="color"
  value={slide.background}
  onChange={(event) => onUpdate('background', event.target.value)}
/>
    </aside>
  )
}

export default PropertiesPanel
