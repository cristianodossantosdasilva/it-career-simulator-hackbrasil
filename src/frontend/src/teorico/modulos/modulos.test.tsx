import '@testing-library/jest-dom/vitest'
import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it } from 'vitest'
import { PaginaAprender } from '../../jornada/paginas/PaginaAprender'
import { DOMINIOS_SIMULADO } from '../../jornada/simulados/configSimulado'
import { LeitorModulo, analisarModulo, slugTopico, topicosDoModulo } from './LeitorModulo'
import { ARQUIVO_DO_DOMINIO, moduloDoDominio } from './catalogoModulos'

afterEach(cleanup)

const TOPICOS: Record<string, string[]> = {
  acesso: ['Ciclo de vida da conta', 'Diretório e permissões', 'Senhas e MFA'],
  redes: ['DNS', 'Diagnóstico de conectividade', 'Endereçamento e DHCP'],
  hardware: ['Armazenamento e memória', 'Diagnóstico de equipamentos', 'Periféricos e energia'],
  sistemas: ['Banco de dados e integrações', 'ERP e processos'],
  seguranca: ['Controles técnicos', 'Engenharia social', 'Resposta a incidentes'],
  backup: ['Continuidade', 'Estratégias de backup', 'Restauração'],
}

describe('Leitor de módulo', () => {
  it('lê títulos, listas, notas, negrito e código, sem HTML cru', () => {
    const md = '# X\n\n## Tópico A\n\nTexto **forte** e `ipconfig`.\n\n- um\n- dois\n\n1. passo\n\n> Erro comum: pular a verificação.\n\n<script>alert(1)</script>'
    expect(topicosDoModulo(md)).toEqual(['Tópico A'])
    render(<LeitorModulo md={md} />)
    expect(screen.getByRole('heading', { level: 2, name: 'Tópico A' })).toHaveAttribute('id', slugTopico('Tópico A'))
    expect(screen.getByText('forte').tagName).toBe('STRONG')
    expect(screen.getByText('ipconfig').tagName).toBe('CODE')
    expect(screen.getAllByRole('listitem')).toHaveLength(3)
    expect(screen.getByText(/Erro comum/)).toHaveClass('modulo-nota-erro')
    expect(document.querySelector('script')).toBeNull()
    expect(analisarModulo(md).some((b) => b.tipo === 'p')).toBe(true)
  })
})

describe('Módulos publicados', () => {
  for (const dominio of DOMINIOS_SIMULADO) {
    const md = moduloDoDominio(dominio)
    it.skipIf(!md)(`${dominio}: tem todos os tópicos do banco, conteúdo longo e sem E comercial`, () => {
      const texto = md ?? ''
      const topicos = topicosDoModulo(texto)
      for (const t of TOPICOS[ARQUIVO_DO_DOMINIO[dominio]]) expect(topicos).toContain(t)
      expect(topicos).toContain('Resumo do módulo')
      expect(texto.split(/\s+/).length).toBeGreaterThan(2200)
      expect(texto).not.toContain('&')
    })
  }
})

describe('Página Aprender', () => {
  it('abre o módulo, mostra o índice e leva às questões no fim', () => {
    render(<PaginaAprender />)
    fireEvent.click(screen.getAllByRole('button', { name: 'Estudar o módulo' })[0])
    expect(screen.getByRole('heading', { level: 1, name: 'Acesso e contas' })).toBeInTheDocument()
    expect(screen.getByRole('navigation', { name: 'Tópicos do módulo' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { level: 2, name: 'Senhas e MFA' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Responder as questões' })).toBeInTheDocument()
    fireEvent.click(screen.getByRole('button', { name: 'Todos os módulos' }))
    expect(screen.getByRole('heading', { level: 1, name: 'Aprender' })).toBeInTheDocument()
  })
})
