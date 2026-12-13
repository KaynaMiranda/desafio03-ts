import { User } from './login'

const storageKey = 'diobank'

export const getStoredUser = (): User | null => {
    const stored = localStorage.getItem(storageKey)
    if (!stored) return null

    try {
        const parsed: unknown = JSON.parse(stored)
        if (typeof parsed !== 'object' || parsed === null) return null
        const user = parsed as Record<string, unknown>
        if (
            typeof user.id === 'string' && user.id.length > 0 &&
            typeof user.name === 'string' && user.name.length > 0 &&
            typeof user.email === 'string' && user.email.length > 0
        ) {
            return { id: user.id, name: user.name, email: user.email }
        }
    } catch {
        // Dados inválidos não restauram a sessão.
    }

    return null
}

export const saveStoredUser = (user: User): void => {
    localStorage.setItem(storageKey, JSON.stringify(user))
}

export const clearStoredUser = (): void => {
    localStorage.removeItem(storageKey)
}
