
import { useState } from 'react'
import './App.css'

function App() {
  const [slides, setSlides] = useState([
    {
      title: 'Welcome to our presentation',
      subtitle: 'A new way to communicate ideas.',
      background: '#d1b1f8',
    },
    {
      title: 'Our vision',
      subtitle: 'Turning ideas into meaningful experiences.',
      background: '#DCEBE4',
    },
    {
      title: 'Let’s work together',
      subtitle: 'Building something worth remembering.',
      background: '#F5E6D6',
    },
  ])

  const [selectedSlide, setSelectedSlide] = useState(0)

  function addSlide() {
    const newSlide = {
      title: 'New slide',
      subtitle: 'Add your content here.',
      background: '#E9E1F5',
    }

    setSlides([...slides, newSlide])
    setSelectedSlide(slides.length)
  }

  return (
    <main className="studio">
      <header className="studio-header">
        <h1>DDS Presentation Studio</h1>
        <p>Your creative workspace.</p>
      </header>

      <div className="editor">
        <aside className="slide-sidebar">
          <h2>Slides</h2>

          <button onClick={addSlide}>
            + Add slide
          </button>

          {slides.map((slide, index) => (
            <button
              key={index}
              className={`slide-thumbnail ${
                selectedSlide === index ? 'active' : ''
              }`}
              onClick={() => setSelectedSlide(index)}
            >
              <span>Slide {index + 1}</span>
              <strong>{slide.title}</strong>
            </button>
          ))}
        </aside>

        <section className="slide-workspace">
          <div
            className="slide-preview"
            style={{
              backgroundColor: slides[selectedSlide].background,
            }}
          >
            <h2>{slides[selectedSlide].title}</h2>
            <p>{slides[selectedSlide].subtitle}</p>
          </div>

          <p className="slide-counter">
            Slide {selectedSlide + 1} of {slides.length}
          </p>
        </section>
      </div>
    </main>
  )
}

export default App
