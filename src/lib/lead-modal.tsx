import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from 'react'

interface LeadModalContextValue {
  isOpen: boolean
  interest: string
  open: (interest?: string) => void
  close: () => void
}

const LeadModalContext = createContext<LeadModalContextValue | null>(null)

export function LeadModalProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false)
  const [interest, setInterest] = useState('General Enquiry')

  const open = useCallback((topic?: string) => {
    setInterest(topic ?? 'General Enquiry')
    setIsOpen(true)
  }, [])

  const close = useCallback(() => setIsOpen(false), [])

  const value = useMemo(
    () => ({ isOpen, interest, open, close }),
    [isOpen, interest, open, close],
  )

  return (
    <LeadModalContext.Provider value={value}>
      {children}
    </LeadModalContext.Provider>
  )
}

export function useLeadModal() {
  const ctx = useContext(LeadModalContext)
  if (!ctx) throw new Error('useLeadModal must be used within LeadModalProvider')
  return ctx
}
