import type { IdRota } from '../catalogos/catalogoRotas'
import { NOME_PAGINA } from '../navegacao/rotas'

export function PaginaMinhaTrilha({ rota }: { rota: IdRota | null }) {
  return (
    <div className="page pagina-jornada">
      <h1 className="h1">{NOME_PAGINA['minha-trilha']}</h1>
      <p>{rota}</p>
    </div>
  )
}
