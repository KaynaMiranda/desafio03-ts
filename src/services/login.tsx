import { api } from "../api"

export interface User {
    id: string
    name: string
    email: string
}

export const login = async (email: string, password: string): Promise<User | null> => {
    const data = await api

    if (email !== data.email || password !== data.password) {
        return null
    }

    return { id: data.id, name: data.name, email: data.email }
}
