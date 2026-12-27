import { createContext } from 'react'
export const Session = createContext(null)
// Demo only: accounts live in memory until the tab reloads.
export const accounts = [
  {
    name: 'Thompson P.',
    username: 'thompson',
    email: 'demo@example.com',
    password: 'Blog1234',
  },
]
export function validate(data, current) {
  const errors = {}
  if (!data.name) errors.name = 'Enter your name.'
  if (!/^[\w.-]{3,30}$/.test(data.username))
    errors.username = 'Use 3–30 letters, numbers, dots, underscores or hyphens.'
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email))
    errors.email = 'Enter a valid email.'
  for (const key of ['email', 'username']) {
    if (
      accounts.some(
        (a) =>
          a !== current && a[key].toLowerCase() === data[key].toLowerCase(),
      )
    )
      errors[key] = 'Already in use.'
  }
  return errors
}
