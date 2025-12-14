import axios from 'axios'

const client = axios.create({ baseURL: 'https://jsonplaceholder.typicode.com' })

export async function fetchUsers() {
  const res = await client.get('/users')
  return res.data
}

export type { AxiosError } from 'axios'