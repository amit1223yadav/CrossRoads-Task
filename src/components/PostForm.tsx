import { useDispatch } from 'react-redux'
import type { AppDispatch } from '../store/store'
import { addUser, updateUser } from '../features/postsSlice'
import { useState } from 'react'

interface Props {
  onClose: () => void
  initial?: {
    id?: string | number
    name?: string
    email?: string
    city?: string
    phone?: string
    company?: string
  }
}

export function PostForm({ onClose, initial }: Props) {
  const dispatch = useDispatch<AppDispatch>()
  const [name, setName] = useState(initial?.name ?? '')
  const [email, setEmail] = useState(initial?.email ?? '')
  const [city, setCity] = useState(initial?.city ?? '')
  const [phone, setPhone] = useState(initial?.phone ?? '')
  const [company, setCompany] = useState(initial?.company ?? '')

  const canSubmit = name.trim() && email.trim()

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!canSubmit) return
    if (initial?.id != null) {
      dispatch(updateUser({ id: initial.id, name, email, city, phone, company }))
    } else {
      dispatch(addUser({ name, email, city, phone, company }))
    }
    onClose()
  }

  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true">
      <div className="card modal">
        <h3 style={{ marginTop: 0 }}>{initial?.id ? 'Edit User' : 'Add User'}</h3>
        <form onSubmit={onSubmit}>
          <div style={{ display: 'grid', gap: 12 }}>
            <label>
              <div style={{ marginBottom: 6 }}>Name</div>
              <input className="input" value={name} onChange={e => setName(e.target.value)} />
            </label>
            <label>
              <div style={{ marginBottom: 6 }}>Email</div>
              <input className="input" value={email} onChange={e => setEmail(e.target.value)} />
            </label>
            <label>
              <div style={{ marginBottom: 6 }}>City</div>
              <input className="input" value={city} onChange={e => setCity(e.target.value)} />
            </label>
            <label>
              <div style={{ marginBottom: 6 }}>Phone</div>
              <input className="input" value={phone} onChange={e => setPhone(e.target.value)} />
            </label>
            <label>
              <div style={{ marginBottom: 6 }}>Company</div>
              <input className="input" value={company} onChange={e => setCompany(e.target.value)} />
            </label>
          </div>
          <div style={{ display: 'flex', gap: 8, marginTop: 14, justifyContent: 'flex-end' }}>
            <button type="button" className="btn ghost" onClick={onClose}>Cancel</button>
            <button type="submit" className="btn primary" disabled={!canSubmit}>Save</button>
          </div>
        </form>
      </div>
    </div>
  )
}