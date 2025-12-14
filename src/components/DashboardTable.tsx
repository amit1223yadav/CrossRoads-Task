import { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import type { RootState, AppDispatch } from '../store/store'
import { loadUsers, deleteUser } from '../features/postsSlice'

export function DashboardTable({ onEdit, query }: { onEdit: (p: { id: string|number; name: string; email: string; city?: string; phone?: string; company?: string }) => void, query: string }) {
  const dispatch = useDispatch<AppDispatch>()
  const { items, status, error } = useSelector((s: RootState) => s.users)

  useEffect(() => {
    if (status === 'idle') dispatch(loadUsers())
  }, [dispatch, status])

  const filtered = items.filter(p => {
    const q = query.trim().toLowerCase()
    if (!q) return true
    return (
      String(p.id).toLowerCase().includes(q) ||
      (p.name ?? '').toLowerCase().includes(q) ||
      (p.email ?? '').toLowerCase().includes(q) ||
      (p.city ?? '').toLowerCase().includes(q) ||
      (p.phone ?? '').toLowerCase().includes(q) ||
      (p.company ?? '').toLowerCase().includes(q)
    )
  })

  return (
    <div>
      <h3 style={{ margin: 0, marginBottom: 12 }}>Posts</h3>
      {status === 'loading' && <p className="badge">Loading…</p>}
      {status === 'failed' && <p style={{ color: 'var(--danger)' }}>Error: {error}</p>}
      {status === 'succeeded' && (
        <table className="table" role="table">
          <thead>
            <tr>
              <th>#</th>
              <th>Name</th>
              <th>Email</th>
              <th>City</th>
              <th>Phone</th>
              <th>Company</th>
              <th style={{ width: 160 }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((p, idx) => (
              <tr key={p.id}>
                <td>{idx + 1}</td>
                <td>{p.name}</td>
                <td>{p.email}</td>
                <td>{p.city}</td>
                <td>{p.phone}</td>
                <td>{p.company}</td>
                <td>
                  <div style={{ display: 'flex', gap: 8 }}>
                    <button className="btn" onClick={() => onEdit({ id: p.id, name: p.name, email: p.email, city: p.city, phone: p.phone, company: p.company })}>Edit</button>
                    <button className="btn danger" onClick={() => dispatch(deleteUser(p.id))}>Delete</button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  )
}