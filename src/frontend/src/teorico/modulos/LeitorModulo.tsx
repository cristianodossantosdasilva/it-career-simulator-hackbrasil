import { Fragment, type ReactNode } from 'react'

/** Identificador estável de um título, usado na âncora de cada tópico. */
export function slugTopico(texto: string): string {
  return (
    'topico-' +
    texto
      .normalize('NFD')
      .replace(/[̀-ͯ]/g, '')
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '')
  )
}

/** Negrito com ** e código com crase. Nada além disso: o texto vem do próprio repositório. */
function inline(texto: string): ReactNode[] {
  const partes = texto.split(/(\*\*[^*]+\*\*|`[^`]+`)/g)
  return partes.map((parte, i) => {
    if (parte.startsWith('**') && parte.endsWith('**') && parte.length > 4) return <strong key={i}>{parte.slice(2, -2)}</strong>
    if (parte.startsWith('`') && parte.endsWith('`') && parte.length > 2) return <code key={i}>{parte.slice(1, -1)}</code>
    return <Fragment key={i}>{parte}</Fragment>
  })
}

type Bloco =
  | { tipo: 'h1' | 'h2' | 'h3' | 'p'; texto: string }
  | { tipo: 'ul' | 'ol'; itens: string[] }
  | { tipo: 'nota'; texto: string }

export function analisarModulo(md: string): Bloco[] {
  const blocos: Bloco[] = []
  let paragrafo: string[] = []
  const fecharParagrafo = () => {
    if (paragrafo.length) blocos.push({ tipo: 'p', texto: paragrafo.join(' ') })
    paragrafo = []
  }
  for (const bruta of md.replace(/\r/g, '').split('\n')) {
    const linha = bruta.trim()
    const lista = /^(-|\*|\d+\.)\s+(.*)$/.exec(linha)
    if (!linha) {
      fecharParagrafo()
      continue
    }
    if (linha.startsWith('#')) {
      fecharParagrafo()
      const nivel = (/^#+/.exec(linha)?.[0].length ?? 1) as number
      const texto = linha.replace(/^#+\s*/, '')
      blocos.push({ tipo: nivel === 1 ? 'h1' : nivel === 2 ? 'h2' : 'h3', texto })
    } else if (linha.startsWith('>')) {
      fecharParagrafo()
      blocos.push({ tipo: 'nota', texto: linha.replace(/^>\s*/, '') })
    } else if (lista) {
      fecharParagrafo()
      const tipo = lista[1] === '-' || lista[1] === '*' ? 'ul' : 'ol'
      const ultimo = blocos[blocos.length - 1]
      if (ultimo && ultimo.tipo === tipo) ultimo.itens.push(lista[2])
      else blocos.push({ tipo, itens: [lista[2]] })
    } else {
      paragrafo.push(linha)
    }
  }
  fecharParagrafo()
  return blocos
}

/** Títulos de nível 2 do módulo (os tópicos), na ordem do texto. */
export function topicosDoModulo(md: string): string[] {
  return analisarModulo(md)
    .filter((b) => b.tipo === 'h2')
    .map((b) => (b as { texto: string }).texto)
}

/** Lê o Markdown simples dos módulos. O h1 do arquivo vira h2 da página, e assim por diante. */
export function LeitorModulo({ md }: { md: string }) {
  return (
    <div className="modulo-texto">
      {analisarModulo(md).map((b, i) => {
        switch (b.tipo) {
          case 'h1':
            return null
          case 'h2':
            return (
              <h2 key={i} id={slugTopico(b.texto)} tabIndex={-1} className="modulo-topico">
                {b.texto}
              </h2>
            )
          case 'h3':
            return <h3 key={i}>{inline(b.texto)}</h3>
          case 'p':
            return <p key={i}>{inline(b.texto)}</p>
          case 'nota': {
            const erro = /^Erro comum:/i.test(b.texto)
            return (
              <p key={i} className={erro ? 'modulo-nota modulo-nota-erro' : 'modulo-nota'}>
                {inline(b.texto)}
              </p>
            )
          }
          case 'ul':
            return (
              <ul key={i}>
                {b.itens.map((it, j) => (
                  <li key={j}>{inline(it)}</li>
                ))}
              </ul>
            )
          case 'ol':
            return (
              <ol key={i}>
                {b.itens.map((it, j) => (
                  <li key={j}>{inline(it)}</li>
                ))}
              </ol>
            )
        }
      })}
    </div>
  )
}
