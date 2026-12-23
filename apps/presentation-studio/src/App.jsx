
import { useState } from 'react'
import StudioHeader from './components/StudioHeader'
import SlideSidebar from './components/SlideSidebar'
import PropertiesPanel from './components/PropertiesPanel'
import SlidePreview from './components/SlidePreview'
import './App.css'

// Title typography presets
const typographyPresets = {
  display: {
    fontSize: 56,
    fontWeight: 700,
    fontFamily: 'Georgia',
  },
  heading: {
    fontSize: 40,
    fontWeight: 600,
    fontFamily: 'Arial',
  },
  subheading: {
    fontSize: 28,
    fontWeight: 500,
    fontFamily: 'Arial',
  },
  body: {
    fontSize: 20,
    fontWeight: 400,
    fontFamily: 'Arial',
  },
}

function App() {
  const [slides, setSlides] = useState([
    {
      title: 'Welcome to our presentation',
      subtitle: 'A new way to communicate ideas.',
      background: '#d1b1f8',
      fontSize: 42,
      fontWeight: 400,
      textAlign: 'left',
      subtitleFontSize: 20,
      subtitleFontWeight: 400,
      subtitleTextAlign: 'left',
      subtitleColor: '#333333',
      titleFontFamily: 'Arial',
      subtitleFontFamily: 'Arial',
    },
    {
      title: 'Our vision',
      subtitle: 'Turning ideas into meaningful experiences.',
      background: '#DCEBE4',
      fontSize: 42,
      fontWeight: 400,
      textAlign: 'left',
      subtitleFontSize: 20,
      subtitleFontWeight: 400,
      subtitleTextAlign: 'left',
      subtitleColor: '#333333',
      titleFontFamily: 'Arial',
      subtitleFontFamily: 'Arial',
    },
    {
      title: 'Let’s work together',
      subtitle: 'Building something worth remembering.',
      background: '#F5E6D6',
      fontSize: 42,
      fontWeight: 400,
      textAlign: 'left',
      subtitleFontSize: 20,
      subtitleFontWeight: 400,
      subtitleTextAlign: 'left',
      subtitleColor: '#333333',
      titleFontFamily: 'Arial',
      subtitleFontFamily: 'Arial',
    },
  ])

  const [selectedSlide, setSelectedSlide] = useState(0)

  function addSlide() {
    const newSlide = {
      title: 'New slide',
      subtitle: 'Add your content here.',
      background: '#E9E1F5',
      fontSize: 42,
      fontWeight: 400,
      textAlign: 'left',
      subtitleFontSize: 20,
      subtitleFontWeight: 400,
      subtitleTextAlign: 'left',
      subtitleColor: '#333333',
      titleFontFamily: 'Arial',
      subtitleFontFamily: 'Arial',
    }

    setSlides([...slides, newSlide])
    setSelectedSlide(slides.length)
  }

  function updateSelectedSlide(field, value) {
    setSlides(
      slides.map((slide, index) =>
        index === selectedSlide
          ? { ...slide, [field]: value }
          : slide
      )
    )
  }

  // Apply a typography preset to the selected slide
  function applyTitlePreset(presetName) {
    const preset = typographyPresets[presetName]

    setSlides(
      slides.map((slide, index) =>
        index === selectedSlide
          ? {
              ...slide,
              fontSize: preset.fontSize,
              fontWeight: preset.fontWeight,
              titleFontFamily: preset.fontFamily,
            }
          : slide
      )
    )
  }

  return (
    <main className="studio">
      <StudioHeader />

      <div className="editor">
        <SlideSidebar
          slides={slides}
          selectedSlide={selectedSlide}
          onSelectSlide={setSelectedSlide}
          onAddSlide={addSlide}
        />

        <SlidePreview
          slide={slides[selectedSlide]}
          selectedSlide={selectedSlide}
          totalSlides={slides.length}
        />

        <PropertiesPanel
          slide={slides[selectedSlide]}
          onUpdate={updateSelectedSlide}
          onApplyTitlePreset={applyTitlePreset}
        />
      </div>
    </main>
  )
}

export default App
