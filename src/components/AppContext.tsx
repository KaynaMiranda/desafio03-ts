import { createContext, ReactNode, useState } from 'react'
import { login, User } from '../services/login'
import { clearStoredUser, getStoredUser, saveStoredUser } from '../services/storage'

interface IAppContext {
    user: User | null
    signIn: (email: string, password: string) => Promise<User | null>
    signOut: () => void
}

export const AppContext = createContext({} as IAppContext)

export const AppContextProvider = ({ children }: { children: ReactNode }) => {
    const [user, setUser] = useState<User | null>(getStoredUser)

    const signIn = async (email: string, password: string): Promise<User | null> => {
        const authenticatedUser = await login(email, password)
        if (!authenticatedUser) return null

        saveStoredUser(authenticatedUser)
        setUser(authenticatedUser)
        return authenticatedUser
    }

    const signOut = () => {
        clearStoredUser()
        setUser(null)
    }

    return (
        <AppContext.Provider value={{ user, signIn, signOut }}>
            {children}
        </AppContext.Provider>
    )
}
