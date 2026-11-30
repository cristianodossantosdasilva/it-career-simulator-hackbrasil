const API_BASE = (import.meta.env.VITE_API_BASE_URL ?? '').replace(/\/$/, '')

export interface TurnoConsultor {
  papel: 'aluno' | 'consultor'
  texto: string
}

export interface RespostaConsultor {
  texto: string
  origem: 'ia' | 'pronta'
}

const FALHA = 'Não consegui responder agora. Tente de novo em instantes.'

/** Pergunta ao Consultor de Carreira. A chave da IA fica só no servidor. Falha vira texto de aviso, nunca exceção. */
export async function perguntarConsultor(
  historico: readonly TurnoConsultor[],
  mensagem: string,
  carreira: string | null,
): Promise<RespostaConsultor> {
  try {
    const resp = await fetch(`${API_BASE}/api/consultor/mensagens`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ historico, mensagem, perfil: carreira ? { carreira } : undefined }),
    })
    const corpo = (await resp.json().catch(() => null)) as { texto?: string; origem?: string; mensagem?: string } | null
    if (resp.ok && corpo?.texto) return { texto: corpo.texto, origem: corpo.origem === 'ia' ? 'ia' : 'pronta' }
    return { texto: corpo?.mensagem ?? FALHA, origem: 'pronta' }
  } catch {
    return { texto: FALHA, origem: 'pronta' }
  }
}
