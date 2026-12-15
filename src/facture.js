import { calculerTotal } from './panier.js'
import { appliquerCodePromo } from './promo.js'
import { calculerFrais } from './livraison.js'

export function calculerFacture (articles, options = {}) {
  const sousTotal = calculerTotal(articles)
  const apresRemise = options.code !== undefined
    ? appliquerCodePromo(sousTotal, options.code)
    : sousTotal

  const frais = calculerFrais(apresRemise, options.express)

  return {
    sousTotal: Number(sousTotal.toFixed(2)),
    apresRemise: Number(apresRemise.toFixed(2)),
    frais: Number(frais.toFixed(2)),
    total: Number((apresRemise + frais).toFixed(2))
  }
}