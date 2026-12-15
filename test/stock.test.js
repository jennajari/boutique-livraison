import { describe, it, expect } from 'vitest'
import { verifierStock } from '../src/stock.js'

describe('verifierStock', () => {
  const stock = { 'TSHIRT-01': 5, 'MUG-02': 0 }

  it('accepte une quantité disponible', () => {
    expect(verifierStock(stock, 'TSHIRT-01', 2)).toBe(true)
  })

  it('refuse une quantité supérieure au stock', () => {
    expect(verifierStock(stock, 'TSHIRT-01', 6)).toBe(false)
  })

  it('refuse un produit inconnu', () => {
    expect(() => verifierStock(stock, 'FAUX', 1)).toThrow('Produit inconnu')
  })

  it('refuse une quantité nulle', () => {
    expect(() => verifierStock(stock, 'TSHIRT-01', 0)).toThrow('Quantité invalide')
  })

  it('refuse une quantité négative', () => {
    expect(() => verifierStock(stock, 'TSHIRT-01', -1)).toThrow('Quantité invalide')
  })

  it('refuse une quantité décimale', () => {
    expect(() => verifierStock(stock, 'TSHIRT-01', 1.5)).toThrow('Quantité invalide')
  })

  it('accepte exactement la quantité disponible', () => {
    expect(verifierStock(stock, 'TSHIRT-01', 5)).toBe(true)
  })
})