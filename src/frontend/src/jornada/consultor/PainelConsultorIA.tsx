import { type FormEvent, useEffect, useId, useRef, useState } from 'react'
import { type TurnoConsultor, perguntarConsultor } from '../../api/consultor'
import { Icone } from '../../ui/Icone'
import { rotaPorId } from '../catalogos/catalogoRotas'
import './consultor-ia.css'

export const PERGUNTAS_PRONTAS = [
  'O que faz um profissional de Suporte de TI?',
  'Preciso saber programar?',
  'Por onde eu começo?',
  'Quando chegam as outras carreiras?',
] as const

export const AVISO_IA = 'Este consultor usa IA e pode errar. Confira as informações.'
const LIMITE = 20

interface Mensagem extends TurnoConsultor {
  hora: string
}

function agora(): string {
  return new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })
}

function boasVindas(carreira: string | null): string {
  const nome = carreira ? rotaPorId(carreira as Parameters<typeof rotaPorId>[0])?.nome : null
  return nome
    ? `Oi! Sou o Consultor de Carreira. Vi que o seu perfil combina com ${nome}. Pode me perguntar o que quiser sobre essa carreira ou sobre por onde começar.`
    : 'Oi! Sou o Consultor de Carreira. Pode me perguntar o que quiser sobre as carreiras de TI e por onde começar.'
}

/** Consultor de Carreira com IA, como uma conversa de mensagens: bolhas, digitando e respostas rápidas. */
export function PainelConsultorIA({ carreira }: { carreira: string | null }) {
  const [conversa, setConversa] = useState<Mensagem[]>([])
  const [texto, setTexto] = useState('')
  const [aguardando, setAguardando] = useState(false)
  const idTitulo = useId()
  const idCampo = useId()
  const fim = useRef<HTMLDivElement>(null)
  const esgotou = conversa.length >= LIMITE - 1
  const usadas = new Set(conversa.filter((m) => m.papel === 'aluno').map((m) => m.texto))
  const prontas = PERGUNTAS_PRONTAS.filter((p) => !usadas.has(p))

  useEffect(() => {
    const area = fim.current?.parentElement
    if (area) area.scrollTop = area.scrollHeight
  }, [conversa.length, aguardando])

  async function enviar(mensagem: string) {
    const limpa = mensagem.trim().slice(0, 500)
    if (!limpa || aguardando || esgotou) return
    const historico: TurnoConsultor[] = conversa.map(({ papel, texto: t }) => ({ papel, texto: t }))
    setConversa((atual) => [...atual, { papel: 'aluno', texto: limpa, hora: agora() }])
    setTexto('')
    setAguardando(true)
    const resposta = await perguntarConsultor(historico, limpa, carreira)
    setConversa((atual) => [...atual, { papel: 'consultor', texto: resposta.texto, hora: agora() }])
    setAguardando(false)
  }

  function aoEnviar(evento: FormEvent<HTMLFormElement>) {
    evento.preventDefault()
    void enviar(texto)
  }

  return (
    <section className="chat-consultor" aria-labelledby={idTitulo}>
      <header className="chat-topo">
        <span className="chat-avatar" aria-hidden="true">
          <Icone nome="mentor" tamanho={20} />
        </span>
        <div className="chat-topo-texto">
          <h2 id={idTitulo} className="chat-nome">
            Consultor de Carreira
          </h2>
          <p className="chat-status">
            <span className="chat-status-ponto" aria-hidden="true" />
            {aguardando ? 'digitando...' : 'online agora'}
          </p>
        </div>
      </header>
      <p className="chat-aviso">
        <Icone nome="info" tamanho={16} />
        <span>{AVISO_IA}</span>
      </p>

      <div className="chat-mensagens">
        <ol className="chat-lista" aria-live="polite" aria-label="Conversa com o Consultor de Carreira">
          <li className="chat-linha chat-linha-consultor">
            <div className="chat-bolha">
              <p>{boasVindas(carreira)}</p>
            </div>
          </li>
          {conversa.map((m, indice) => (
            <li key={indice} className={`chat-linha chat-linha-${m.papel}`}>
              <span className="sr-only">{m.papel === 'aluno' ? 'Você disse:' : 'Consultor respondeu:'}</span>
              <div className="chat-bolha">
                <p>{m.texto}</p>
                <span className="chat-hora" aria-hidden="true">
                  {m.hora}
                </span>
              </div>
            </li>
          ))}
          {aguardando && (
            <li className="chat-linha chat-linha-consultor">
              <div className="chat-bolha chat-digitando" role="status" aria-label="O consultor está digitando">
                <span />
                <span />
                <span />
              </div>
            </li>
          )}
        </ol>
        <div ref={fim} />
      </div>

      {esgotou ? (
        <p className="chat-limite">Esta conversa chegou ao limite. Recarregue a página para começar outra.</p>
      ) : (
        <>
          {prontas.length > 0 && (
            <div className="chat-rapidas" role="group" aria-label="Perguntas prontas">
              {prontas.map((pergunta) => (
                <button key={pergunta} type="button" className="chat-rapida" disabled={aguardando} onClick={() => void enviar(pergunta)}>
                  {pergunta}
                </button>
              ))}
            </div>
          )}
          <form className="chat-compositor" onSubmit={aoEnviar}>
            <label htmlFor={idCampo} className="sr-only">
              Sua pergunta sobre carreira
            </label>
            <input
              id={idCampo}
              className="chat-campo"
              value={texto}
              maxLength={500}
              autoComplete="off"
              placeholder="Escreva sua pergunta sobre carreira"
              onChange={(e) => setTexto(e.target.value)}
            />
            <button type="submit" className="chat-enviar" aria-label="Enviar" disabled={aguardando || !texto.trim()}>
              <Icone nome="avancar" tamanho={20} />
            </button>
          </form>
        </>
      )}
    </section>
  )
}
