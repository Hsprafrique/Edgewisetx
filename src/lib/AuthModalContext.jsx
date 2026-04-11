import { createContext, useContext, useState } from 'react'
import AuthModal from '@/components/AuthModal'

const AuthModalContext = createContext()

export function AuthModalProvider({ children }) {
  const [open, setOpen] = useState(false)
  return (
    <AuthModalContext.Provider value={{ openAuth: () => setOpen(true) }}>
      {children}
      <AuthModal open={open} onClose={() => setOpen(false)} />
    </AuthModalContext.Provider>
  )
}

export const useAuthModal = () => useContext(AuthModalContext)
