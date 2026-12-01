/** Módulos teóricos do Aprender: um arquivo Markdown por domínio, nesta pasta. */
const ARQUIVOS = import.meta.glob('./*.md', { query: '?raw', import: 'default', eager: true }) as Record<string, string>

/** Nome do domínio (como no banco de questões) para o arquivo do módulo. */
export const ARQUIVO_DO_DOMINIO: Readonly<Record<string, string>> = {
  'Acesso e contas': 'acesso',
  Redes: 'redes',
  Hardware: 'hardware',
  'Sistemas e ERP': 'sistemas',
  Segurança: 'seguranca',
  'Backup e continuidade': 'backup',
}

export function moduloDoDominio(dominio: string): string | null {
  const id = ARQUIVO_DO_DOMINIO[dominio]
  return (id && ARQUIVOS[`./${id}.md`]) || null
}

/** Tempo de leitura estimado, em minutos (200 palavras por minuto). */
export function minutosDeLeitura(md: string): number {
  return Math.max(1, Math.round(md.split(/\s+/).filter(Boolean).length / 200))
}
