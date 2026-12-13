import { login } from './login'

describe('login', () => {
  it('aceita email e senha corretos', async () => {
    await expect(login('nath@dio.bank', '123456')).resolves.toEqual({
      id: '1',
      name: 'Nathaly Souza',
      email: 'nath@dio.bank'
    })
  })

  it.each([
    ['nath@dio.bank', 'senha-errada'],
    ['outro@dio.bank', '123456'],
    ['', '123456'],
    ['nath@dio.bank', '']
  ])('rejeita credenciais inválidas (%s)', async (email, password) => {
    await expect(login(email, password)).resolves.toBeNull()
  })
})
