import { describe, expect, it } from 'vitest'

import { isValidCnpj } from '../isValidCnpj'

describe('isValidCnpj', () => {
  it('validates CNPJ correctly', () => {
    expect(isValidCnpj('73400598000180')).toBe(true)
    expect(isValidCnpj('73.400.598/0001-80')).toBe(true)
    expect(isValidCnpj('12.ABC.345/01DE-35')).toBe(true)
    expect(isValidCnpj('90.021.382/0001-22')).toBe(true)
    expect(isValidCnpj('90.024.778/0001-23')).toBe(true)
    expect(isValidCnpj('90.025.108/0001-21')).toBe(true)
    expect(isValidCnpj('90.025.255/0001-00')).toBe(true)
    expect(isValidCnpj('90.024.420/0001-09')).toBe(true)
    expect(isValidCnpj('90.024.781/0001-47')).toBe(true)
    expect(isValidCnpj('04.740.714/0001-97')).toBe(true)
    expect(isValidCnpj('44.108.058/0001-29')).toBe(true)
    expect(isValidCnpj('90.024.780/0001-00')).toBe(true)
    expect(isValidCnpj('90.024.779/0001-78')).toBe(true)
    expect(isValidCnpj('00000000000191')).toBe(true)
    expect(isValidCnpj('ABCDEFGHIJKL80')).toBe(true)

    expect(isValidCnpj('')).toBe(false) //Vazio
    expect(isValidCnpj("'!@#$%&*-_=+^~")).toBe(false) //Apenas caracteres não permitido
    expect(isValidCnpj('$0123456789ABC')).toBe(false) //Caracter não permitido no início
    expect(isValidCnpj('0123456?789ABC')).toBe(false) //Caracter não permitido no meio
    expect(isValidCnpj('0123456789ABC#')).toBe(false) //Caracter não permitido no fim
    expect(isValidCnpj('12.ABc.345/01DE-35')).toBe(false) //Com letra minúscula
    expect(isValidCnpj('12.345.678/9123-45')).toBe(false)
    expect(isValidCnpj('0000000000019')).toBe(false) //Dígitos a menos
    expect(isValidCnpj('000000000001911')).toBe(false) //Dígitos a mais
    expect(isValidCnpj('0000000000019L')).toBe(false) //Letra na posição do segundo DV
    expect(isValidCnpj('000000000001P1')).toBe(false) //Letra na posição do primeiro DV
    expect(isValidCnpj('00000000000192')).toBe(false) //DV inválido
    expect(isValidCnpj('ABCDEFGHIJKL81')).toBe(false) //DV inválido
    expect(isValidCnpj('00000000000000')).toBe(false) //CNPJ zerado
    expect(isValidCnpj('00.000.000/0000-00')).toBe(false) //CNPJ zerado com máscara
    expect(isValidCnpj('11111111111111')).toBe(false)
    expect(isValidCnpj('22222222222222')).toBe(false)
    expect(isValidCnpj('33333333333333')).toBe(false)
    expect(isValidCnpj('44444444444444')).toBe(false)
    expect(isValidCnpj('55555555555555')).toBe(false)
    expect(isValidCnpj('66666666666666')).toBe(false)
    expect(isValidCnpj('77777777777777')).toBe(false)
    expect(isValidCnpj('88888888888888')).toBe(false)
    expect(isValidCnpj('99999999999999')).toBe(false)
  })
})
