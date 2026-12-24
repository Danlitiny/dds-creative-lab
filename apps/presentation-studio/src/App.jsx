import { useEffect, useMemo, useRef, useState } from 'react'
import {
  Plus, Copy, Trash2, ChevronUp, ChevronDown, Download, FileImage,
  FileText, Presentation, Check, PanelLeftClose, PanelLeftOpen, PanelRightClose, PanelRightOpen,
} from 'lucide-react'
import SlideCanvas from './components/SlideCanvas'
import PropertiesPanel from './components/PropertiesPanel'
import { makeSlide, starterSlides, templates } from './data/templates'
import { loadProject, saveProject } from './utils/storage'
import { exportPdf, exportPowerPoint, exportSlidePng } from './utils/export'
import './App.css'

const STORAGE_PROJECT_NAME = 'DDS Presentation'
const titlePresets = {
  display: { size: 58, weight: 700, font: 'Georgia' },
  heading: { size: 44, weight: 700, font: 'Arial' },
  subheading: { size: 32, weight: 600, font: 'Arial' },
  body: { size: 24, weight: 400, font: 'Arial' },
}

function App() {
  const saved = useMemo(() => loadProject(), [])
  const [projectName, setProjectName] = useState(saved?.projectName || STORAGE_PROJECT_NAME)
  const [slides, setSlides] = useState(saved?.slides?.length ? saved.slides : starterSlides)
  const [selectedId, setSelectedId] = useState(saved?.slides?.[0]?.id || starterSlides[0].id)
  const [savedStatus, setSavedStatus] = useState('All changes saved')
  const [sidebarOpen, setSidebarOpen] = useState(true)
  const [propertiesOpen, setPropertiesOpen] = useState(true)
  const [exportMenuOpen, setExportMenuOpen] = useState(false)
  const [exporting, setExporting] = useState('')
  const canvasRefs = useRef({})
  const exportRefs = useRef({})
  const selectedSlide = slides.find((slide) => slide.id === selectedId) || slides[0]
  const selectedIndex = slides.findIndex((slide) => slide.id === selectedId)

  useEffect(() => {
    const timer = setTimeout(() => {
      const success = saveProject({ projectName, slides })
      setSavedStatus(success ? 'Saved locally' : 'Could not save')
    }, 450)
    return () => clearTimeout(timer)
  }, [projectName, slides])

  function updateSlide(field, value) {
    setSlides((current) => current.map((slide) => slide.id === selectedId ? { ...slide, [field]: value } : slide))
  }

  function applyTemplate(templateId) {
    const template = templates.find((item) => item.id === templateId)
    if (!template) return
    setSlides((current) => current.map((slide) => slide.id === selectedId ? {
      ...slide,
      layout: template.id,
      background: template.background,
      titleColor: template.titleColor,
      subtitleColor: template.subtitleColor,
      titleSize: template.titleSize,
      subtitleSize: template.subtitleSize,
      titleAlign: template.titleAlign || template.align || 'left',
      subtitleAlign: template.subtitleAlign || template.align || 'left',
      eyebrow: template.eyebrow,
      titlePreset: '',
      subtitlePreset: '',
    } : slide))
  }

  function applyPreset(which, presetName) {
    const preset = titlePresets[presetName]
    if (!preset) return
    setSlides((current) => current.map((slide) => slide.id === selectedId ? {
      ...slide,
      [which === 'title' ? 'titleSize' : 'subtitleSize']: preset.size,
      [which === 'title' ? 'titleWeight' : 'subtitleWeight']: preset.weight,
      [which === 'title' ? 'titleFont' : 'subtitleFont']: preset.font,
      [which === 'title' ? 'titlePreset' : 'subtitlePreset']: presetName,
    } : slide))
  }

  function addSlide() {
    const newSlide = makeSlide({ title: 'Your next idea starts here', subtitle: 'Add a supporting thought or explanation.' })
    setSlides((current) => [...current, newSlide])
    setSelectedId(newSlide.id)
  }

  function duplicateSlide(id) {
    const index = slides.findIndex((slide) => slide.id === id)
    const copy = { ...slides[index], id: crypto.randomUUID(), title: `${slides[index].title} (copy)` }
    const next = [...slides]
    next.splice(index + 1, 0, copy)
    setSlides(next)
    setSelectedId(copy.id)
  }

  function deleteSlide(id) {
    if (slides.length === 1) return
    const index = slides.findIndex((slide) => slide.id === id)
    const next = slides.filter((slide) => slide.id !== id)
    setSlides(next)
    if (selectedId === id) setSelectedId(next[Math.max(0, index - 1)].id)
  }

  function moveSlide(id, direction) {
    const index = slides.findIndex((slide) => slide.id === id)
    const target = index + direction
    if (target < 0 || target >= slides.length) return
    const next = [...slides]
    ;[next[index], next[target]] = [next[target], next[index]]
    setSlides(next)
  }

  async function runExport(type) {
    try {
      setExporting(type)
      if (type === 'png') {
        await exportSlidePng(canvasRefs.current[selectedId], `dds-slide-${selectedIndex + 1}.png`)
      } else if (type === 'pdf') {
        await exportPdf(slides, (id) => exportRefs.current[id])
      } else {
        await exportPowerPoint(slides)
      }
      setExportMenuOpen(false)
    } catch (error) {
      console.error(error)
      window.alert('Export failed. Please try again. If it continues, check the browser console.')
    } finally {
      setExporting('')
    }
  }

  return (
    <main className="studio-shell">
      <header className="topbar">
        <div className="brand-lockup">
          <div className="brand-mark">D</div>
          <div><strong>DDS</strong><span>CREATIVE TOOLS / PRESENTATION STUDIO</span></div>
        </div>
        <div className="project-title">
          <input aria-label="Project name" value={projectName} onChange={(e) => setProjectName(e.target.value)} />
          <span className="save-status"><Check size={13} /> {savedStatus}</span>
        </div>
        <div className="top-actions">
          <button className="icon-button mobile-toggle" title="Toggle slides panel" aria-label="Toggle slides panel" onClick={() => setSidebarOpen(!sidebarOpen)}>{sidebarOpen ? <PanelLeftClose /> : <PanelLeftOpen />}</button>
          <button className="icon-button mobile-toggle" title="Toggle properties panel" aria-label="Toggle properties panel" onClick={() => setPropertiesOpen(!propertiesOpen)}>{propertiesOpen ? <PanelRightClose /> : <PanelRightOpen />}</button>
          <div className={`export-menu ${exportMenuOpen ? 'open' : ''}`}>
            <button className="primary-button" aria-haspopup="menu" aria-expanded={exportMenuOpen} onClick={() => setExportMenuOpen((open) => !open)} disabled={!!exporting}>
              <Download size={16} /> {exporting ? 'Exporting…' : 'Export'}
            </button>
            <div className="export-options" role="menu">
              <button role="menuitem" onClick={() => runExport('png')} disabled={!!exporting}><FileImage size={15} /> Current slide as PNG</button>
              <button role="menuitem" onClick={() => runExport('pdf')} disabled={!!exporting}><FileText size={15} /> Full deck as PDF</button>
              <button role="menuitem" onClick={() => runExport('pptx')} disabled={!!exporting}><Presentation size={15} /> Editable PowerPoint</button>
            </div>
          </div>
        </div>
      </header>

      <div className={`studio-body ${sidebarOpen ? '' : 'sidebar-hidden'} ${propertiesOpen ? '' : 'properties-hidden'}`}>
        {sidebarOpen && (
          <aside className="slides-sidebar">
            <div className="sidebar-heading"><div><span className="eyebrow-small">YOUR DECK</span><h2>Slides <span>{slides.length}</span></h2></div><button className="icon-button add-button" onClick={addSlide} title="Add slide"><Plus size={18} /></button></div>
            <div className="slide-list">
              {slides.map((slide, index) => (
                <div key={slide.id} className={`slide-list-item ${slide.id === selectedId ? 'active' : ''}`}>
                  <button className="thumbnail-button" onClick={() => setSelectedId(slide.id)}>
                    <div className="thumbnail" style={{ background: slide.background, color: slide.titleColor }}>
                      <small style={{ color: slide.accentColor, textAlign: slide.titleAlign || slide.align || 'left' }}>{slide.eyebrow}</small>
                      <strong style={{ textAlign: slide.titleAlign || slide.align || 'left' }}>{slide.title}</strong>
                      <span style={{ color: slide.subtitleColor, textAlign: slide.subtitleAlign || slide.align || 'left' }}>{slide.subtitle}</span>
                    </div>
                    <span className="slide-index">{String(index + 1).padStart(2, '0')}</span>
                  </button>
                  <div className="slide-item-actions">
                    <button title="Move up" disabled={index === 0} onClick={() => moveSlide(slide.id, -1)}><ChevronUp size={14} /></button>
                    <button title="Move down" disabled={index === slides.length - 1} onClick={() => moveSlide(slide.id, 1)}><ChevronDown size={14} /></button>
                    <button title="Duplicate" onClick={() => duplicateSlide(slide.id)}><Copy size={14} /></button>
                    <button title="Delete" disabled={slides.length === 1} onClick={() => deleteSlide(slide.id)}><Trash2 size={14} /></button>
                  </div>
                </div>
              ))}
            </div>
            <button className="add-slide-button" onClick={addSlide}><Plus size={16} /> Add slide</button>
          </aside>
        )}

        <section className="workspace">
          <div className="workspace-topline"><span>CANVAS</span><span>{selectedIndex + 1} OF {slides.length} SLIDES</span></div>
          <div className="canvas-stage">
            <div className="canvas-wrap">
              {selectedSlide && <SlideCanvas ref={(node) => { canvasRefs.current[selectedId] = node }} slide={selectedSlide} pageNumber={selectedIndex + 1} total={slides.length} />}
            </div>
          </div>
          <div className="workspace-footer"><span>16:9 PRESENTATION FORMAT</span><span>Changes save automatically in this browser</span></div>
        </section>

        {propertiesOpen && <PropertiesPanel
          slide={selectedSlide}
          onUpdate={updateSlide}
          onApplyTemplate={applyTemplate}
          onApplyTitlePreset={(value) => applyPreset('title', value)}
          onApplySubtitlePreset={(value) => applyPreset('subtitle', value)}
        />}
      </div>

      <div className="export-render-stage" aria-hidden="true">
        {slides.map((slide, index) => (
          <SlideCanvas
            key={slide.id}
            ref={(node) => { exportRefs.current[slide.id] = node }}
            slide={slide}
            pageNumber={index + 1}
            total={slides.length}
          />
        ))}
      </div>
    </main>
  )
}

export default App