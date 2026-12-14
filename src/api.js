const USERNAME = 'larissagsfrancaa'
const API = 'https://api.github.com'

async function request(url) {
  const response = await fetch(url, { headers: { Accept: 'application/vnd.github+json' } })
  if (!response.ok) throw new Error('Não foi possível carregar os dados do GitHub.')
  return response.json()
}
export function buscarPerfil() {
  return request(`${API}/users/${USERNAME}`)
}
export async function buscarRepositorios() {
  const repos = await request(`${API}/users/${USERNAME}/repos?sort=updated&per_page=100`)
  return repos.filter(repo => !repo.fork).sort((a,b) => new Date(b.updated_at)-new Date(a.updated_at))
}
export function buscarRepositorio(nome) {
  return request(`${API}/repos/${USERNAME}/${nome}`)
}
export const githubUrl = `https://github.com/${USERNAME}`
export const contatoHandle = 'larissagsfranca'
