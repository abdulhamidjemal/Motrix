
import { createContext, useContext, useState } from 'react'
import { MOCK_USERS } from '../data/users.js'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  // Load registered users from localStorage
  const [users, setUsers] = useState(() => {
    try {
      const savedUsers = JSON.parse(
        localStorage.getItem('motrix_users') || '[]'
      )

      const combinedUsers = [...MOCK_USERS]

      savedUsers.forEach((savedUser) => {
        const alreadyExists = combinedUsers.some(
          (item) =>
            item.email.toLowerCase() === savedUser.email.toLowerCase()
        )

        if (!alreadyExists) {
          combinedUsers.push(savedUser)
        }
      })

      return combinedUsers
    } catch {
      return [...MOCK_USERS]
    }
  })

  // Restore current session
  const [user, setUser] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('motrix_user')) || null
    } catch {
      return null
    }
  })

  // Login existing users
  const login = (email, password) => {
    const foundUser = users.find(
      (item) =>
        item.email.toLowerCase() === email.trim().toLowerCase() &&
        item.password === password
    )

    if (!foundUser) {
      return {
        success: false,
        message: 'Invalid email or password.',
      }
    }

    const loggedInUser = {
      id: foundUser.id,
      name: foundUser.name,
      email: foundUser.email,
      role: foundUser.role,
    }

    setUser(loggedInUser)
    localStorage.setItem('motrix_user', JSON.stringify(loggedInUser))

    return { success: true, user: loggedInUser }
  }

  // Register new customers
  const register = (name, email, password) => {
    const normalizedEmail = email.trim().toLowerCase()

    const existingUser = users.find(
      (item) => item.email.toLowerCase() === normalizedEmail
    )

    if (existingUser) {
      return {
        success: false,
        message: 'An account with this email already exists.',
      }
    }

    const newUser = {
      id: `customer-${Date.now()}`,
      name: name.trim(),
      email: normalizedEmail,
      password,
      role: 'customer',
    }

    const updatedUsers = [...users, newUser]

    setUsers(updatedUsers)

    // Save registered accounts
    const customerUsers = updatedUsers.filter(
      (item) => item.role === 'customer'
    )

    localStorage.setItem('motrix_users', JSON.stringify(customerUsers))

    const loggedInUser = {
      id: newUser.id,
      name: newUser.name,
      email: newUser.email,
      role: newUser.role,
    }

    setUser(loggedInUser)
    localStorage.setItem('motrix_user', JSON.stringify(loggedInUser))

    return { success: true, user: loggedInUser }
  }

  // Logout current user
  const logout = () => {
    setUser(null)
    localStorage.removeItem('motrix_user')
  }

  return (
    <AuthContext.Provider value={{ user, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

// Custom hook for accessing authentication
export function useAuth() {
  return useContext(AuthContext)
}
