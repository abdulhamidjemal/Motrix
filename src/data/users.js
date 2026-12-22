
import { USER_ROLES } from './role.js'

export const MOCK_USERS = [
  {
    id: 'admin-001',
    name: 'MOTRIX Administrator',
    email: 'admin@motrix.com',
    password: 'Admin123!',
    role: USER_ROLES.ADMIN,
  },
  {
    id: 'mechanic-001',
    name: 'MOTRIX Mechanic',
    email: 'mechanic@motrix.com',
    password: 'Mechanic123!',
    role: USER_ROLES.MECHANIC,
  },
]
