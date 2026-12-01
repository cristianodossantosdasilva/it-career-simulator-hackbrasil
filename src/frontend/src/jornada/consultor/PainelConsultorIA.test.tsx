import '@testing-library/jest-dom/vitest'
import { cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { AVISO_IA, PERGUNTAS_PRONTAS, PainelConsultorIA } from './PainelConsultorIA'

afterEach(() => {
  cleanup()
  vi.restoreAllMocks()
})

function respostaJson(corpo: unknown, status = 200) {
  return new Response(JSON.stringify(corpo), { status, headers: { 'Content-Type': 'application/json' } })
}

describe('PainelConsultorIA', () => {
  it('mostra o aviso de IA e as quatro perguntas prontas', () => {
    render(<PainelConsultorIA carreira="suporte-ti" />)
    expect(screen.getByText('Este consultor usa IA e pode errar. Confira as informações.')).toBeInTheDocument()
    expect(AVISO_IA).toBe('Este consultor usa IA e pode errar. Confira as informações.')
    expect(PERGUNTAS_PRONTAS).toHaveLength(4)
    for (const pergunta of PERGUNTAS_PRONTAS) {
      expect(screen.getByRole('button', { name: pergunta })).toBeEnabled()
    }
  })

  it('clicar numa pergunta pronta faz POST em /api/consultor/mensagens e mostra a resposta', async () => {
    const espiao = vi
      .spyOn(globalThis, 'fetch')
      .mockResolvedValue(respostaJson({ texto: 'Não precisa saber programar para começar.', origem: 'pronta' }))
    render(<PainelConsultorIA carreira="suporte-ti" />)

    fireEvent.click(screen.getByRole('button', { name: 'Preciso saber programar?' }))

    expect(await screen.findByText('Não precisa saber programar para começar.')).toBeInTheDocument()
    expect(espiao).toHaveBeenCalledTimes(1)
    const [url, init] = espiao.mock.calls[0] as [string, RequestInit]
    expect(url).toMatch(/\/api\/consultor\/mensagens$/)
    expect(init.method).toBe('POST')
    const corpo = JSON.parse(String(init.body)) as { mensagem: string; historico: unknown[]; perfil?: { carreira: string } }
    expect(corpo.mensagem).toBe('Preciso saber programar?')
    expect(corpo.historico).toEqual([])
    expect(corpo.perfil).toEqual({ carreira: 'suporte-ti' })
    // A pergunta do aluno também aparece na conversa.
    expect(screen.getAllByText('Preciso saber programar?')).toHaveLength(1)
    expect(screen.queryByRole('button', { name: 'Preciso saber programar?' })).not.toBeInTheDocument()
  })

  it('o campo livre envia a pergunta digitada com o histórico anterior', async () => {
    const espiao = vi
      .spyOn(globalThis, 'fetch')
      .mockResolvedValueOnce(respostaJson({ texto: 'Primeira resposta.', origem: 'ia' }))
      .mockResolvedValueOnce(respostaJson({ texto: 'Segunda resposta.', origem: 'ia' }))
    render(<PainelConsultorIA carreira={null} />)

    fireEvent.click(screen.getByRole('button', { name: 'Por onde eu começo?' }))
    await screen.findByText('Primeira resposta.')
    fireEvent.change(screen.getByLabelText('Sua pergunta sobre carreira'), { target: { value: 'E o salário?' } })
    fireEvent.click(screen.getByRole('button', { name: 'Enviar' }))
    await screen.findByText('Segunda resposta.')

    const segundo = JSON.parse(String((espiao.mock.calls[1] as [string, RequestInit])[1].body)) as {
      historico: { papel: string; texto: string }[]
      perfil?: unknown
    }
    expect(segundo.historico.map((t) => t.papel)).toEqual(['aluno', 'consultor'])
    expect(segundo.perfil).toBeUndefined()
  })

  it('fetch rejeitado mostra "Não consegui responder agora" e a tela continua usável', async () => {
    vi.spyOn(globalThis, 'fetch').mockRejectedValue(new TypeError('sem rede'))
    render(<PainelConsultorIA carreira="suporte-ti" />)

    fireEvent.click(screen.getByRole('button', { name: 'Quando chegam as outras carreiras?' }))

    expect(await screen.findByText(/Não consegui responder agora/)).toBeInTheDocument()
    await waitFor(() => expect(screen.getByRole('button', { name: 'Preciso saber programar?' })).toBeEnabled())
    expect(screen.getByText(AVISO_IA)).toBeInTheDocument()
  })

  it('resposta 400 do servidor mostra a mensagem enviada por ele, sem quebrar', async () => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValue(
      respostaJson({ codigo: 'limite_conversa', mensagem: 'Esta conversa chegou ao limite de 20 mensagens.' }, 400),
    )
    render(<PainelConsultorIA carreira="suporte-ti" />)
    fireEvent.click(screen.getByRole('button', { name: 'Preciso saber programar?' }))
    expect(await screen.findByText('Esta conversa chegou ao limite de 20 mensagens.')).toBeInTheDocument()
  })
})
