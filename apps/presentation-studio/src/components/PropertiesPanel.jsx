
import SelectControl from './SelectControl'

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

      <label>Title font size</label>
      <input
        type="number"
        min="12"
        max="100"
        value={slide.fontSize}
        onChange={(event) =>
          onUpdate('fontSize', Number(event.target.value))
        }
      />

      <SelectControl
        label="Title font weight"
        value={slide.fontWeight}
        onChange={(value) => onUpdate('fontWeight', Number(value))}
        options={[
          { value: 400, label: 'Regular' },
          { value: 500, label: 'Medium' },
          { value: 600, label: 'Semi-bold' },
          { value: 700, label: 'Bold' },
        ]}
      />

<SelectControl
  label="Title font family"
  value={slide.titleFontFamily}
  onChange={(value) =>
    onUpdate('titleFontFamily', value)
  }
  options={[
    { value: 'Arial', label: 'Arial' },
    { value: 'Georgia', label: 'Georgia' },
    { value: 'Verdana', label: 'Verdana' },
    { value: 'Trebuchet MS', label: 'Trebuchet MS' },
    { value: 'Times New Roman', label: 'Times New Roman' },
  ]}
/>
      <SelectControl
        label="Title alignment"
        value={slide.textAlign}
        onChange={(value) => onUpdate('textAlign', value)}
        options={[
          { value: 'left', label: 'Left' },
          { value: 'center', label: 'Centre' },
          { value: 'right', label: 'Right' },
        ]}
      />

      <label>Subtitle font size</label>
      <input
        type="number"
        min="10"
        max="60"
        value={slide.subtitleFontSize}
        onChange={(event) =>
          onUpdate('subtitleFontSize', Number(event.target.value))
        }
      />
      <label>Subtitle colour</label>
<input
  type="color"
  value={slide.subtitleColor}
  onChange={(event) =>
    onUpdate('subtitleColor', event.target.value)
  }
/>

      <SelectControl
        label="Subtitle font weight"
        value={slide.subtitleFontWeight}
        onChange={(value) =>
          onUpdate('subtitleFontWeight', Number(value))
        }
        options={[
          { value: 400, label: 'Regular' },
          { value: 500, label: 'Medium' },
          { value: 600, label: 'Semi-bold' },
          { value: 700, label: 'Bold' },
        ]}
      />

<SelectControl
  label="Subtitle font family"
  value={slide.subtitleFontFamily}
  onChange={(value) =>
    onUpdate('subtitleFontFamily', value)
  }
  options={[
    { value: 'Arial', label: 'Arial' },
    { value: 'Georgia', label: 'Georgia' },
    { value: 'Verdana', label: 'Verdana' },
    { value: 'Trebuchet MS', label: 'Trebuchet MS' },
    { value: 'Times New Roman', label: 'Times New Roman' },
  ]}
/>
      <SelectControl
        label="Subtitle alignment"
        value={slide.subtitleTextAlign}
        onChange={(value) => onUpdate('subtitleTextAlign', value)}
        options={[
          { value: 'left', label: 'Left' },
          { value: 'center', label: 'Centre' },
          { value: 'right', label: 'Right' },
        ]}
      />
    </aside>
  )
}

export default PropertiesPanel
