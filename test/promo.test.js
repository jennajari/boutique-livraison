import { describe, it, expect } from 'vitest'
import { appliquerCodePromo } from '../src/promo.js'

describe('appliquerCodePromo', () => {
  it('applique une réduction de 10 %', () => {
    expect(appliquerCodePromo(100, 'BIENVENUE10')).toBe(90)
  })

  it('retire 5 euros', () => {
    expect(appliquerCodePromo(20, 'MOINS5')).toBe(15)
  })

  it('ne descend pas sous 0 euro', () => {
    expect(appliquerCodePromo(3, 'MOINS5')).toBe(0)
  })

  it('refuse un code promo invalide', () => {
    expect(() => appliquerCodePromo(50, 'FAUX')).toThrow('Code promo invalide')
  })

  it('refuse un montant négatif', () => {
    expect(() => appliquerCodePromo(-10, 'MOINS5')).toThrow('Montant invalide')
  })

  it('refuse un montant non numérique', () => {
    expect(() => appliquerCodePromo('abc', 'MOINS5')).toThrow('Montant invalide')
  })
})