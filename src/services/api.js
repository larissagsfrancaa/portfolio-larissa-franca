// Serviço de API: busca repositórios públicos do GitHub.
// A chamada está pronta; se preferir outra conta, altere o usuário abaixo.
const GITHUB_USERNAME = 'larissagsfrancaa'

export async function getFeaturedRepositories() {
  const response = await fetch(
    `https://api.github.com/users/${GITHUB_USERNAME}/repos?sort=updated&per_page=6`,
    { headers: { Accept: 'application/vnd.github+json' } },
  )

  if (!response.ok) {
    throw new Error('Falha ao consultar a API do GitHub.')
  }

  const repositories = await response.json()
  return repositories.filter(repo => !repo.fork).slice(0, 6)
}