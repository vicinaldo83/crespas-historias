/**
 * Garante que links internos funcionem tanto na raiz (usuario.github.io)
 * quanto em subcaminhos de repositório (usuario.github.io/mestrado-sil/).
 */
export function withBase(path = ""): string {
  const base = import.meta.env.BASE_URL.replace(/\/$/, "");
  const cleanPath = path.replace(/^\//, "");
  return cleanPath ? `${base}/${cleanPath}` : `${base}/`;
}

