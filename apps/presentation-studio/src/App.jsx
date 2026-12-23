
import StudioHeader from './components/StudioHeader'
import SlideSidebar from './components/SlideSidebar'
import PropertiesPanel from './components/PropertiesPanel'
import { useState } from 'react'
import './App.css'
import SlidePreview from './components/SlidePreview'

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
        />
      </div>
    </main>
  )
}

export default App
