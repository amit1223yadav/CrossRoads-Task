import './App.css'
import { Provider } from 'react-redux'
import { store } from './store/store'
import { Header } from './components/Header'
import { DashboardTable } from './components/DashboardTable'
import { PostForm } from './components/PostForm'
import { useEffect, useState } from 'react'

function App() {
  const [theme, setTheme] = useState<'dark' | 'light'>(() => {
    const saved = localStorage.getItem('theme') as 'dark' | 'light' | null
    return saved ?? 'dark'
  })
  const [openForm, setOpenForm] = useState(false)
  const [selected, setSelected] = useState<{ id?: string|number; title?: string; body?: string } | undefined>(undefined)
  const [query, setQuery] = useState('')

  const toggleTheme = () => {
    const next = theme === 'dark' ? 'light' : 'dark'
    setTheme(next)
    localStorage.setItem('theme', next)
  }

  useEffect(() => {
    const root = document.documentElement
    if (theme === 'light') {
      root.classList.add('light')
    } else {
      root.classList.remove('light')
    }
  }, [theme])

  return (
    <Provider store={store}>
      <div className={theme === 'light' ? 'light' : ''}>
        <div className="app">
          <Header onAdd={() => { setSelected(undefined); setOpenForm(true) }} onToggleTheme={toggleTheme} theme={theme} onSearch={setQuery} />
          <div className="card" style={{ marginBottom: 16 }}>
            <DashboardTable onEdit={(p) => { setSelected(p); setOpenForm(true) }} query={query} />
          </div>
          {openForm && (
            <PostForm onClose={() => setOpenForm(false)} initial={selected} />
          )}
        </div>
      </div>
    </Provider>
  )
}

export default App
