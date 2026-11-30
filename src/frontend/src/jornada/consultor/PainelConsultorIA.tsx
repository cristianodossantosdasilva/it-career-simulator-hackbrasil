import { type FormEvent, useId, useState } from 'react'
import { type TurnoConsultor, perguntarConsultor } from '../../api/consultor'
import './consultor-ia.css'

export const PERGUNTAS_PRONTAS = [
  'O que faz um profissional de Suporte de TI?',
  'Preciso saber programar?',
  'Por onde eu começo?',
  'Quando chegam as outras carreiras?',
] as const

export const AVISO_IA = 'Este consultor usa IA e pode errar. Confira as informações.'
const LIMITE = 20

/** Consultor de Carreira com IA: perguntas prontas, campo livre e o aviso sempre visível. */
export function PainelConsultorIA({ carreira }: { carreira: string | null }) {
  const [conversa, setConversa] = useState<TurnoConsultor[]>([])
  const [texto, setTexto] = useState('')
  const [aguardando, setAguardando] = useState(false)
  const idTitulo = useId()
  const idCampo = useId()
  const esgotou = conversa.length >= LIMITE - 1

  async function enviar(mensagem: string) {
    const limpa = mensagem.trim().slice(0, 500)
    if (!limpa || aguardando || esgotou) return
    const historico = conversa
    setConversa([...historico, { papel: 'aluno', texto: limpa }])
    setTexto('')
    setAguardando(true)
    const resposta = await perguntarConsultor(historico, limpa, carreira)
    setConversa((atual) => [...atual, { papel: 'consultor', texto: resposta.texto }])
    setAguardando(false)
  }

  function aoEnviar(evento: FormEvent<HTMLFormElement>) {
    evento.preventDefault()
    void enviar(texto)
  }

  return (
    <section className="certsim-cartao consultor-ia" aria-labelledby={idTitulo}>
      <h2 id={idTitulo} className="h3">
        Consultor de Carreira
      </h2>
      <p className="consultor-ia-aviso">{AVISO_IA}</p>
      <div className="consultor-ia-prontas">
        {PERGUNTAS_PRONTAS.map((pergunta) => (
          <button
            key={pergunta}
            type="button"
            className="btn btn-secondary btn-sm"
            disabled={aguardando || esgotou}
            onClick={() => void enviar(pergunta)}
          >
            {pergunta}
          </button>
        ))}
      </div>
      {conversa.length > 0 && (
        <ol className="consultor-ia-conversa" aria-live="polite">
          {conversa.map((turno, indice) => (
            <li key={indice} className={`consultor-ia-turno consultor-ia-${turno.papel}`}>
              <span className="consultor-ia-autor">{turno.papel === 'aluno' ? 'Você' : 'Consultor'}</span>
              <p>{turno.texto}</p>
            </li>
          ))}
          {aguardando && <li className="consultor-ia-turno muted">O consultor está escrevendo...</li>}
        </ol>
      )}
      {esgotou ? (
        <p className="muted">Esta conversa chegou ao limite. Recarregue a página para começar outra.</p>
      ) : (
        <form className="consultor-ia-form" onSubmit={aoEnviar}>
          <label htmlFor={idCampo}>Sua pergunta sobre carreira</label>
          <div className="acoes-linha consultor-ia-linha">
            <input
              id={idCampo}
              className="consultor-ia-campo"
              value={texto}
              maxLength={500}
              autoComplete="off"
              onChange={(e) => setTexto(e.target.value)}
            />
            <button type="submit" className="btn btn-primary" disabled={aguardando || !texto.trim()}>
              Perguntar
            </button>
          </div>
        </form>
      )}
    </section>
  )
}
