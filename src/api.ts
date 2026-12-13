export interface Account {
    email: string
    password: string
    name: string
    balance: number
    id: string
}

const conta: Account = {
    email: 'nath@dio.bank',
    password: '123456',
    name: 'Nathaly Souza',
    balance: 2000.00,
    id: '1'
}

export const api: Promise<Account> = new Promise((resolve) => {
    setTimeout(() => {
        resolve(conta)
    }, 3000)
})
