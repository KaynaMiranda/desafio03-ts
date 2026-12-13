import { clearStoredUser, getStoredUser, saveStoredUser } from './storage'

const user = { id: '1', name: 'Nathaly Souza', email: 'nath@dio.bank' }

beforeEach(() => localStorage.clear())

describe('armazenamento da sessão', () => {
  it('salva e recupera os dados públicos da usuária', () => {
    saveStoredUser(user)

    expect(getStoredUser()).toEqual(user)
    expect(localStorage.getItem('diobank')).not.toContain('password')
  })

  it('não restaura uma sessão ausente ou inválida', () => {
    expect(getStoredUser()).toBeNull()
    localStorage.setItem('diobank', '{inválido')
    expect(getStoredUser()).toBeNull()
    localStorage.setItem('diobank', JSON.stringify({ login: true }))
    expect(getStoredUser()).toBeNull()
  })

  it('remove os dados ao sair', () => {
    saveStoredUser(user)
    clearStoredUser()

    expect(getStoredUser()).toBeNull()
  })
})
