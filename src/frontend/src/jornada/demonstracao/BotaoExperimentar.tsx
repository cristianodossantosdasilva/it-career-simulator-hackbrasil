import { useId } from 'react'
import { useArmazenamentoJornada } from '../contextoArmazenamentoJornada'
import { executarPlanoDemonstracao, planejarAtalho } from './planoDemonstracao'
import { APOIO_ATALHO_EXPERIMENTAR, ROTULO_ATALHO_EXPERIMENTAR } from './textosDemonstracao'

/**
 * Atalho_Experimentar da Página Início. É botão e não link porque, com cartão, a ação também ativa o
 * modo. Sem cartão, leva ao Diagnóstico_Rápido. Nunca troca o cartão.
 */
export function BotaoExperimentar() {
  const armazenamento = useArmazenamentoJornada()
  const idApoio = useId()
  return (
    <div className="atalho-experimentar">
      <button
        type="button"
        className="inicio-link"
        aria-describedby={idApoio}
        onClick={() => executarPlanoDemonstracao(planejarAtalho(armazenamento.cartao), armazenamento)}
      >
        <span>{ROTULO_ATALHO_EXPERIMENTAR}</span>
      </button>
      <p id={idApoio} className="muted atalho-experimentar-apoio">
        {APOIO_ATALHO_EXPERIMENTAR}
      </p>
    </div>
  )
}