import Texto from '../portfolio/Texto'
import { getQuemSouEu } from '../../content'

function SecaoQuemSouEu() {
  return (
    <div className="pf-bloco">
      <Texto>{getQuemSouEu()}</Texto>
    </div>
  )
}
export default SecaoQuemSouEu
