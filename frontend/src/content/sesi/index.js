import { quemSouEu } from './quemSouEu'
import { matematica } from './matematica'
import { cienciasDaNatureza } from './cienciasDaNatureza'
import { cienciasHumanas } from './cienciasHumanas'
import { linguagens } from './linguagens'

export { quemSouEu }
export const conteudoSesi = {
  matematica,
  'ciencias-da-natureza': cienciasDaNatureza,
  'ciencias-humanas': cienciasHumanas,
  linguagens,
}
