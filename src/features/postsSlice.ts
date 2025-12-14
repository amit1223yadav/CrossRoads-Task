import { createAsyncThunk, createSlice, nanoid } from '@reduxjs/toolkit'
import type { PayloadAction } from '@reduxjs/toolkit'
import { fetchUsers } from '../services/api'

export interface User {
  id: number | string
  name: string
  email: string
  city?: string
  phone?: string
  company?: string
}

interface UsersState {
  items: User[]
  status: 'idle' | 'loading' | 'succeeded' | 'failed'
  error?: string
}

const initialState: UsersState = {
  items: [],
  status: 'idle',
}

export const loadUsers = createAsyncThunk('users/load', async () => {
  const data = await fetchUsers()
  // Map JSONPlaceholder users to our shape
  return (data as any[]).map(u => ({
    id: u.id,
    name: u.name,
    email: u.email,
    city: u.address?.city,
    phone: u.phone,
    company: u.company?.name,
  })) as User[]
})

const usersSlice = createSlice({
  name: 'users',
  initialState,
  reducers: {
    addUser: {
      reducer(state, action: PayloadAction<User>) {
        state.items.unshift(action.payload)
      },
      prepare(user: Omit<User, 'id'>) {
        return { payload: { id: nanoid(), ...user } }
      },
    },
    updateUser(state, action: PayloadAction<User>) {
      const idx = state.items.findIndex(p => p.id === action.payload.id)
      if (idx !== -1) state.items[idx] = action.payload
    },
    deleteUser(state, action: PayloadAction<string | number>) {
      state.items = state.items.filter(p => p.id !== action.payload)
    },
  },
  extraReducers: builder => {
    builder
      .addCase(loadUsers.pending, state => {
        state.status = 'loading'
        state.error = undefined
      })
      .addCase(loadUsers.fulfilled, (state, action) => {
        state.status = 'succeeded'
        state.items = action.payload
      })
      .addCase(loadUsers.rejected, (state, action) => {
        state.status = 'failed'
        state.error = action.error.message || 'Failed to load users'
      })
  },
})

export const { addUser, updateUser, deleteUser } = usersSlice.actions
export default usersSlice.reducer