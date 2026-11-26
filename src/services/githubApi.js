/* Service d'accès à l'API REST de GitHub. */
export const GITHUB_USERNAME = "github-john-doe";

const API_URL = "https://api.github.com/users/";

/**
 * Récupère le profil public d'un utilisateur GitHub.
 * @param {string} username - Identifiant GitHub (par défaut : github-john-doe).
 * @returns {Promise<object>} Les données du profil au format JSON.
 */
export async function fetchGithubProfile(username = GITHUB_USERNAME) {
  const response = await fetch(`${API_URL}${username}`, {
    headers: { Accept: "application/vnd.github+json" },
  });

  if (!response.ok) {
    throw new Error(`HTTP ${response.status} — ${response.statusText}`);
  }

  return response.json();
}
