const STORAGE_KEY = 'dds-presentation-studio-project-v1'

export function saveProject(project) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(project))
    return true
  } catch (error) {
    console.error('Could not save project:', error)
    return false
  }
}

export function loadProject() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? JSON.parse(raw) : null
  } catch (error) {
    console.error('Could not load project:', error)
    return null
  }
}