import { FaMoon, FaSun, FaPlus, FaSearch } from 'react-icons/fa'

export function Header({ onAdd, onToggleTheme, theme, onSearch }: {
  onAdd: () => void
  onToggleTheme: () => void
  theme: 'dark' | 'light'
  onSearch: (q: string) => void
}) {
  return (
    <div className="header">
      <div className="title">
        <span className="badge">Redux</span>
        <h2>CRUD Dashboard</h2>
      </div>
      <div className="toolbar">
        <div className="card" style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '6px 10px' }}>
          <FaSearch />
          <input className="input" placeholder="Search posts..." onChange={e => onSearch(e.target.value)} style={{ width: 220 }} />
        </div>
        <button className="btn ghost" onClick={onToggleTheme} aria-label="Toggle theme">
          {theme === 'dark' ? <FaSun /> : <FaMoon />} {theme === 'dark' ? 'Light' : 'Dark'} Mode
        </button>
        <button className="btn primary" onClick={onAdd}>
          <FaPlus style={{ marginRight: 6 }} /> Add Post
        </button>
      </div>
    </div>
  )
}