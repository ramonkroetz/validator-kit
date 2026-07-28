import { describe, expect, it } from 'vitest'

import { isValidCpf } from '../isValidCpf'

describe('isValidCpf', () => {
  it('validates CPF correctly', () => {
    expect(isValidCpf('95108159005')).toBe(true)
    expect(isValidCpf('951.081.590-05')).toBe(true)
    expect(isValidCpf(95108159005)).toBe(true)
    expect(isValidCpf('12345678912')).toBe(false)
    expect(isValidCpf(12345678912)).toBe(false)
    expect(isValidCpf('33333333333')).toBe(false)
    expect(isValidCpf(33333333333)).toBe(false)
    expect(isValidCpf('333.333.333-33')).toBe(false)
    expect(isValidCpf(951081590052)).toBe(false)
    expect(isValidCpf('951.081.590-052')).toBe(false)
  })
})
