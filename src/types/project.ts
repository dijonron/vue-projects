import type { Status } from './status'

export interface Project {
  id: string
  name: string
  status: Status
  owner: string
  createdAt: string
  description: string
}
