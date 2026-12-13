import { fireEvent, render, screen, waitFor } from '@testing-library/react'
import App from './App'
import { login, User } from './services/login'

jest.mock('./services/login', () => ({ login: jest.fn() }))

const user: User = { id: '1', name: 'Nathaly Souza', email: 'nath@dio.bank' }
const mockedLogin = login as jest.MockedFunction<typeof login>

beforeEach(() => {
  localStorage.clear()
  window.history.pushState({}, '', '/')
  mockedLogin.mockReset()
})

it('mantém a visitante no login ao tentar acessar informações da conta', async () => {
  window.history.pushState({}, '', '/infoconta')
  render(<App />)

  expect(await screen.findByText('Faça o login')).toBeInTheDocument()
  expect(screen.queryByText('Nome: Nathaly Souza')).not.toBeInTheDocument()
})

it('exibe nome e email quando a sessão está armazenada', () => {
  localStorage.setItem('diobank', JSON.stringify(user))
  window.history.pushState({}, '', '/infoconta')
  render(<App />)

  expect(screen.getByText('Nome: Nathaly Souza')).toBeInTheDocument()
  expect(screen.getByText('Email: nath@dio.bank')).toBeInTheDocument()
  expect(screen.queryByText('Faça o login')).not.toBeInTheDocument()
})

it('não abre a tela de login quando já existe sessão', async () => {
  localStorage.setItem('diobank', JSON.stringify(user))
  render(<App />)

  expect(await screen.findByText('Sair')).toBeInTheDocument()
  expect(screen.queryByText('Faça o login')).not.toBeInTheDocument()
})

it('envia email e senha e mantém o login quando as credenciais falham', async () => {
  mockedLogin.mockResolvedValue(null)
  const alert = jest.spyOn(window, 'alert').mockImplementation(() => {})
  render(<App />)

  fireEvent.change(screen.getByPlaceholderText('email'), { target: { value: user.email } })
  fireEvent.change(screen.getByPlaceholderText('password'), { target: { value: 'errada' } })
  fireEvent.click(screen.getByText('Entrar'))

  await waitFor(() => expect(alert).toHaveBeenCalledWith('Email ou senha inválidos'))
  expect(mockedLogin).toHaveBeenCalledWith(user.email, 'errada')
  expect(screen.getByText('Faça o login')).toBeInTheDocument()
  expect(localStorage.getItem('diobank')).toBeNull()
  alert.mockRestore()
})

it('guarda a usuária ao entrar e limpa a sessão ao sair', async () => {
  mockedLogin.mockResolvedValue(user)
  render(<App />)

  fireEvent.change(screen.getByPlaceholderText('email'), { target: { value: user.email } })
  fireEvent.change(screen.getByPlaceholderText('password'), { target: { value: '123456' } })
  fireEvent.click(screen.getByText('Entrar'))

  await waitFor(() => expect(screen.queryByText('Faça o login')).not.toBeInTheDocument())
  expect(JSON.parse(localStorage.getItem('diobank') || 'null')).toEqual(user)

  fireEvent.click(screen.getByText('Sair'))
  expect(await screen.findByText('Faça o login')).toBeInTheDocument()
  expect(localStorage.getItem('diobank')).toBeNull()
})
