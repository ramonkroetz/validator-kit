const tamanhoCNPJSemDV: number = 12
const regexCNPJSemDV: RegExp = /^([A-Z\d]){12}$/
const regexCNPJ: RegExp = /^([A-Z\d]){12}(\d){2}$/
const regexCaracteresMascara: RegExp = /[./-]/g
const regexCaracteresNaoPermitidos: RegExp = /[^A-Z\d./-]/i
const valorBase: number = '0'.charCodeAt(0)
const pesosDV: number[] = [6, 5, 4, 3, 2, 9, 8, 7, 6, 5, 4, 3, 2]
const cnpjZerado: string = '00000000000000'

export function isValidCnpj(cnpj: string) {
  if (!regexCaracteresNaoPermitidos.test(cnpj)) {
    const cnpjSemMascara = cnpj.replace(regexCaracteresMascara, '')
    if (regexCNPJ.test(cnpjSemMascara) && cnpjSemMascara !== cnpjZerado) {
      const dvInformado = cnpjSemMascara.substring(tamanhoCNPJSemDV)
      const cnpjSemDV = cnpjSemMascara.substring(0, tamanhoCNPJSemDV)
      if (regexCNPJSemDV.test(cnpjSemDV) && cnpjSemDV !== cnpjZerado.substring(0, tamanhoCNPJSemDV)) {
        let somatorioDV1 = 0
        let somatorioDV2 = 0
        for (let i = 0; i < tamanhoCNPJSemDV; i++) {
          const asciiDigito = cnpjSemDV.charCodeAt(i) - valorBase
          somatorioDV1 += asciiDigito * pesosDV[i + 1]
          somatorioDV2 += asciiDigito * pesosDV[i]
        }
        const dv1 = somatorioDV1 % 11 < 2 ? 0 : 11 - (somatorioDV1 % 11)
        somatorioDV2 += dv1 * pesosDV[tamanhoCNPJSemDV]
        const dv2 = somatorioDV2 % 11 < 2 ? 0 : 11 - (somatorioDV2 % 11)
        return dvInformado === `${dv1}${dv2}`
      }
    }
  }

  return false
}
