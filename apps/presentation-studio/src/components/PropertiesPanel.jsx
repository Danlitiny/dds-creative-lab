import { templates } from '../data/templates'

const fontOptions = ['Arial', 'Georgia', 'Verdana', 'Trebuchet MS', 'Times New Roman']
const weightOptions = [
  { value: 400, label: 'Regular' },
  { value: 500, label: 'Medium' },
  { value: 600, label: 'Semi-bold' },
  { value: 700, label: 'Bold' },
]

function Field({ label, children }) {
  return <label className="field"><span>{label}</span>{children}</label>
}

function PropertiesPanel({ slide, onUpdate, onApplyTemplate, onApplyTitlePreset, onApplySubtitlePreset }) {
  if (!slide) return <aside className="properties-panel empty-panel">Select a slide to edit its properties.</aside>

  return (
    <aside className="properties-panel">
      <div className="panel-heading"><div><span className="eyebrow-small">CUSTOMISE</span><h2>Slide properties</h2></div></div>
      <Field label="Layout preset">
        <select value={slide.layout || 'minimal'} onChange={(e) => onApplyTemplate(e.target.value)}>
          {templates.map((template) => <option key={template.id} value={template.id}>{template.name}</option>)}
        </select>
      </Field>

      <div className="field-group-title">CONTENT</div>
      <Field label="Eyebrow / label">
        <input value={slide.eyebrow} onChange={(e) => onUpdate('eyebrow', e.target.value)} placeholder="Small section label" />
      </Field>
      <Field label="Slide title">
        <textarea rows="3" value={slide.title} onChange={(e) => onUpdate('title', e.target.value)} />
      </Field>
      <Field label="Subtitle">
        <textarea rows="4" value={slide.subtitle} onChange={(e) => onUpdate('subtitle', e.target.value)} />
      </Field>

      <div className="field-group-title">TITLE TYPOGRAPHY</div>
      <Field label="Title preset">
        <select value={slide.titlePreset || ''} onChange={(e) => e.target.value && onApplyTitlePreset(e.target.value)}>
          <option value="">Custom</option><option value="display">Display</option><option value="heading">Heading</option><option value="subheading">Subheading</option><option value="body">Body</option>
        </select>
      </Field>
      <div className="field-row">
        <Field label="Size (px)"><input type="number" min="12" max="100" value={slide.titleSize} onChange={(e) => onUpdate('titleSize', Number(e.target.value))} /></Field>
        <Field label="Weight"><select value={slide.titleWeight} onChange={(e) => onUpdate('titleWeight', Number(e.target.value))}>{weightOptions.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}</select></Field>
      </div>
      <Field label="Font family"><select value={slide.titleFont} onChange={(e) => onUpdate('titleFont', e.target.value)}>{fontOptions.map((font) => <option key={font}>{font}</option>)}</select></Field>
      <Field label="Title alignment"><select value={slide.titleAlign || slide.align || 'left'} onChange={(e) => onUpdate('titleAlign', e.target.value)}><option value="left">Left</option><option value="center">Centre</option><option value="right">Right</option></select></Field>

      <div className="field-group-title">SUBTITLE TYPOGRAPHY</div>
      <Field label="Subtitle preset">
        <select value={slide.subtitlePreset || ''} onChange={(e) => e.target.value && onApplySubtitlePreset(e.target.value)}>
          <option value="">Custom</option><option value="display">Display</option><option value="heading">Heading</option><option value="subheading">Subheading</option><option value="body">Body</option>
        </select>
      </Field>
      <div className="field-row">
        <Field label="Size (px)"><input type="number" min="10" max="60" value={slide.subtitleSize} onChange={(e) => onUpdate('subtitleSize', Number(e.target.value))} /></Field>
        <Field label="Weight"><select value={slide.subtitleWeight} onChange={(e) => onUpdate('subtitleWeight', Number(e.target.value))}>{weightOptions.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}</select></Field>
      </div>
      <Field label="Font family"><select value={slide.subtitleFont} onChange={(e) => onUpdate('subtitleFont', e.target.value)}>{fontOptions.map((font) => <option key={font}>{font}</option>)}</select></Field>
      <Field label="Subtitle alignment"><select value={slide.subtitleAlign || slide.align || 'left'} onChange={(e) => onUpdate('subtitleAlign', e.target.value)}><option value="left">Left</option><option value="center">Centre</option><option value="right">Right</option></select></Field>

      <div className="field-group-title">COLOUR</div>
      <div className="field-row">
        <Field label="Background"><input className="color-input" type="color" value={slide.background} onChange={(e) => onUpdate('background', e.target.value)} /></Field>
        <Field label="Accent"><input className="color-input" type="color" value={slide.accentColor} onChange={(e) => onUpdate('accentColor', e.target.value)} /></Field>
      </div>
      <div className="field-row">
        <Field label="Title"><input className="color-input" type="color" value={slide.titleColor} onChange={(e) => onUpdate('titleColor', e.target.value)} /></Field>
        <Field label="Subtitle"><input className="color-input" type="color" value={slide.subtitleColor} onChange={(e) => onUpdate('subtitleColor', e.target.value)} /></Field>
      </div>
    </aside>
  )
}

export default PropertiesPanel