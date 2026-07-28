import { beforeAll, describe, expect, it } from 'vitest'

import {
  alphanumeric,
  cnpj,
  compose,
  configureValidations,
  confirmPassword,
  cpf,
  cpfOrCnpj,
  date,
  email,
  length,
  max,
  maxLength,
  min,
  minAge,
  minLength,
  number,
  onlyLettersNumbersAccentsSpaces,
  onlyNumbers,
  required,
  url,
} from '../validations'

const errorRequiredMessage = 'This field is required'
const errorNumberMessage = 'This field must be a number'
const errorEmailMessage = 'This field must be a valid email'
const errorCpfMessage = 'This field must be a valid CPF'
const errorCnpjMessage = 'This field must be a valid CNPJ'
const errorCpfOrCnpjMessage = 'This field must be a valid CPF or CNPJ'
const errorDateMessage = 'This field must be a valid date'
const errorUrlMessage = 'This field must be a valid URL'
const errorMinMessage = 'This field must be greater than or equal to the minimum value'
const errorMaxMessage = 'This field must be less than or equal to the maximum value'
const errorConfirmPasswordMessage = 'Passwords do not match'
const errorOnlyNumbersMessage = 'This field must contain only numbers'
const errorMinLengthMessage = 'This field must have at least the minimum length'
const errorMaxLengthMessage = 'This field must have at most the maximum length'
const errorOnlyLettersNumbersAccentsSpacesMessage = 'This field must contain only letters, numbers, accents, and spaces'
const errorAlphanumericMessage = 'This field must contain only letters and numbers'
const errorMinAgeMessage = 'You must be at least the minimum age'
const errorLengthMessage = 'This field must have the exact length'

describe('Validations', () => {
  beforeAll(() => {
    configureValidations({
      dateFormat: 'YYYY-MM-DD',
      defaultMessages: {
        required: () => errorRequiredMessage,
        number: () => errorNumberMessage,
        email: () => errorEmailMessage,
        cpf: () => errorCpfMessage,
        cnpj: () => errorCnpjMessage,
        cpfOrCnpj: () => errorCpfOrCnpjMessage,
        date: () => errorDateMessage,
        url: () => errorUrlMessage,
        min: () => errorMinMessage,
        max: () => errorMaxMessage,
        confirmPassword: () => errorConfirmPasswordMessage,
        onlyNumbers: () => errorOnlyNumbersMessage,
        minLength: () => errorMinLengthMessage,
        maxLength: () => errorMaxLengthMessage,
        onlyLettersNumbersAccentsSpaces: () => errorOnlyLettersNumbersAccentsSpacesMessage,
        alphanumeric: () => errorAlphanumericMessage,
        minAge: () => errorMinAgeMessage,
        length: () => errorLengthMessage,
      },
    })
  })

  it('required validations', () => {
    expect(required()).toBe(errorRequiredMessage)
    expect(required('')).toBe(errorRequiredMessage)
    expect(required('  ')).toBe(errorRequiredMessage)
    expect(required('', 'Custom message')).toBe('Custom message')

    expect(required('Valid Input')).toBeUndefined()
    expect(required(123)).toBeUndefined()
    expect(required('123')).toBeUndefined()
    expect(required(0)).toBeUndefined()
    expect(required('Valid    ')).toBeUndefined()
  })

  it('number validations', () => {
    expect(number()).toBe(errorNumberMessage)
    expect(number('asd123')).toBe(errorNumberMessage)
    expect(number('  ')).toBe(errorNumberMessage)
    expect(number('text')).toBe(errorNumberMessage)
    expect(number('', 'Custom message')).toBe('Custom message')
    expect(number('123')).toBe(errorNumberMessage)
    expect(number('-1')).toBe(errorNumberMessage)
    expect(number(NaN)).toBe(errorNumberMessage)
    expect(number(Infinity)).toBe(errorNumberMessage)

    expect(number(123)).toBeUndefined()
    expect(number(0)).toBeUndefined()
    expect(number(-1)).toBeUndefined()
    expect(number(3.14)).toBeUndefined()
  })

  it('email validations', () => {
    expect(email()).toBe(errorEmailMessage)
    expect(email('')).toBe(errorEmailMessage)
    expect(email('invalid-email')).toBe(errorEmailMessage)
    expect(email('user@')).toBe(errorEmailMessage)
    expect(email('@domain.com')).toBe(errorEmailMessage)
    expect(email('user@domain')).toBe(errorEmailMessage)
    expect(email('user@domain.', 'Custom message')).toBe('Custom message')
    expect(email('user@domain..com')).toBe(errorEmailMessage)
    expect(email(123)).toBe(errorEmailMessage)
    expect(email(0)).toBe(errorEmailMessage)

    expect(email('K9I9H@example.com')).toBeUndefined()
  })

  it('cpf validations', () => {
    expect(cpf()).toBe(errorCpfMessage)
    expect(cpf('')).toBe(errorCpfMessage)
    expect(cpf('123.456.789-00')).toBe(errorCpfMessage)
    expect(cpf('111.111.111-11')).toBe(errorCpfMessage)
    expect(cpf('22222222222')).toBe(errorCpfMessage)
    expect(cpf('123.456.789-00', 'Custom message')).toBe('Custom message')
    expect(cpf(12345678900)).toBe(errorCpfMessage)
    expect(cpf('280698260022')).toBe(errorCpfMessage)
    expect(cpf('280.698.260-022')).toBe(errorCpfMessage)

    expect(cpf(28069826002)).toBeUndefined()
    expect(cpf('280.698.260-02')).toBeUndefined()
  })

  it('cnpj validations', () => {
    expect(cnpj()).toBe(errorCnpjMessage)
    expect(cnpj('')).toBe(errorCnpjMessage)
    expect(cnpj('12.345.678/0001-00')).toBe(errorCnpjMessage)
    expect(cnpj('11.111.111/1111-11')).toBe(errorCnpjMessage)
    expect(cnpj('22222222000122')).toBe(errorCnpjMessage)
    expect(cnpj('12.345.678/0001-00', 'Custom message')).toBe('Custom message')
    expect(cnpj(12345678000100)).toBe(errorCnpjMessage)
    expect(cnpj('73.400.598/0001-800')).toBe(errorCnpjMessage)
    expect(cnpj('123456780001000')).toBe(errorCnpjMessage)

    expect(cnpj(73400598000180)).toBeUndefined()
    expect(cnpj('73.400.598/0001-80')).toBeUndefined()
    expect(cnpj('12.ABC.345/01DE-35')).toBeUndefined()
    expect(cnpj('12ABC34501DE35')).toBeUndefined()
  })

  it('cpfOrCnpj validations', () => {
    expect(cpfOrCnpj()).toBe(errorCpfOrCnpjMessage)
    expect(cpfOrCnpj('')).toBe(errorCpfOrCnpjMessage)
    expect(cpfOrCnpj('123.456.789-00')).toBe(errorCpfOrCnpjMessage)
    expect(cpfOrCnpj('12.345.678/0001-00')).toBe(errorCpfOrCnpjMessage)
    expect(cpfOrCnpj('111.111.111-11')).toBe(errorCpfOrCnpjMessage)
    expect(cpfOrCnpj('11.111.111/1111-11')).toBe(errorCpfOrCnpjMessage)
    expect(cpfOrCnpj('22222222222')).toBe(errorCpfOrCnpjMessage)
    expect(cpfOrCnpj('22222222000122')).toBe(errorCpfOrCnpjMessage)
    expect(cpfOrCnpj('123.456.789-00', 'Custom message')).toBe('Custom message')
    expect(cpfOrCnpj(12345678900)).toBe(errorCpfOrCnpjMessage)
    expect(cpfOrCnpj(12345678000100)).toBe(errorCpfOrCnpjMessage)
    expect(cpfOrCnpj('280698260022')).toBe(errorCpfOrCnpjMessage)
    expect(cpfOrCnpj('73.400.598/0001-800')).toBe(errorCpfOrCnpjMessage)
    expect(cpfOrCnpj('280.698.260-022')).toBe(errorCpfOrCnpjMessage)
    expect(cpfOrCnpj('123456780001000')).toBe(errorCpfOrCnpjMessage)

    expect(cpfOrCnpj(28069826002)).toBeUndefined()
    expect(cpfOrCnpj('280.698.260-02')).toBeUndefined()
    expect(cpfOrCnpj(73400598000180)).toBeUndefined()
    expect(cpfOrCnpj('73.400.598/0001-80')).toBeUndefined()
    expect(cpfOrCnpj('12.ABC.345/01DE-35')).toBeUndefined()
    expect(cpfOrCnpj('12ABC34501DE35')).toBeUndefined()
  })

  it('date validations', () => {
    const dateValidator = date()

    expect(dateValidator()).toBe(errorDateMessage)
    expect(dateValidator('')).toBe(errorDateMessage)
    expect(dateValidator('2023/10/05')).toBe(errorDateMessage)
    expect(dateValidator('05-10-2023')).toBe(errorDateMessage)
    expect(dateValidator('2023-13-01')).toBe(errorDateMessage)
    expect(dateValidator('2023-00-10', 'Custom message')).toBe('Custom message')
    expect(dateValidator('2023-02-30')).toBe(errorDateMessage)
    expect(dateValidator('invalid-date')).toBe(errorDateMessage)
    expect(dateValidator(20231005)).toBe(errorDateMessage)

    expect(dateValidator('2023-10-05')).toBeUndefined()
    expect(dateValidator('2000-02-29')).toBeUndefined()
    expect(date('DD/MM/YYYY')('05/10/2023', '')).toBeUndefined()
    expect(date('YYYY/MM/DD')('2023/10/05', '')).toBeUndefined()
  })

  it('url validations', () => {
    expect(url()).toBe(errorUrlMessage)
    expect(url('')).toBe(errorUrlMessage)
    expect(url('invalid-url')).toBe(errorUrlMessage)
    expect(url('www.example.com')).toBe(errorUrlMessage)
    expect(url('https//example.com', 'Custom message')).toBe('Custom message')
    expect(url(12345)).toBe(errorUrlMessage)

    expect(url('http://example.com')).toBeUndefined()
    expect(url('http://www.example.com')).toBeUndefined()
    expect(url('https://www.example.com/path?query=string#fragment')).toBeUndefined()
    expect(url('ftp://example.com/resource.txt')).toBeUndefined()
  })

  it('min validations', () => {
    const minValueValidator = min(10)

    expect(minValueValidator()).toBe(errorMinMessage)
    expect(minValueValidator('')).toBe(errorMinMessage)
    expect(minValueValidator(' ')).toBe(errorMinMessage)
    expect(minValueValidator('-1')).toBe(errorMinMessage)
    expect(minValueValidator(0)).toBe(errorMinMessage)
    expect(minValueValidator(5)).toBe(errorMinMessage)
    expect(minValueValidator(9.99)).toBe(errorMinMessage)
    expect(minValueValidator('9')).toBe(errorMinMessage)
    expect(minValueValidator(5, 'Custom message')).toBe('Custom message')

    expect(minValueValidator(10)).toBeUndefined()
    expect(minValueValidator(15)).toBeUndefined()
    expect(minValueValidator(10.01)).toBeUndefined()
    expect(minValueValidator('10.01')).toBeUndefined()
  })

  it('max validations', () => {
    const maxValueValidator = max(10)

    expect(maxValueValidator()).toBe(errorMaxMessage)
    expect(maxValueValidator('')).toBe(errorMaxMessage)
    expect(maxValueValidator(' ')).toBe(errorMaxMessage)
    expect(maxValueValidator('11')).toBe(errorMaxMessage)
    expect(maxValueValidator(15)).toBe(errorMaxMessage)
    expect(maxValueValidator(10.01)).toBe(errorMaxMessage)
    expect(maxValueValidator('10.5')).toBe(errorMaxMessage)
    expect(maxValueValidator(15, 'Custom message')).toBe('Custom message')

    expect(maxValueValidator(10)).toBeUndefined()
    expect(maxValueValidator(5)).toBeUndefined()
    expect(maxValueValidator(0)).toBeUndefined()
    expect(maxValueValidator('9.99')).toBeUndefined()
  })

  it('confirmPassword validations', () => {
    const password = 'SecurePass123'
    const confirmPasswordValidator = confirmPassword(password)

    expect(confirmPasswordValidator('WrongPass')).toBe(errorConfirmPasswordMessage)
    expect(confirmPasswordValidator('', 'Custom message')).toBe('Custom message')

    expect(confirmPasswordValidator('SecurePass123')).toBeUndefined()
  })

  it('onlyNumbers validations', () => {
    expect(onlyNumbers()).toBe(errorOnlyNumbersMessage)
    expect(onlyNumbers('')).toBe(errorOnlyNumbersMessage)
    expect(onlyNumbers('123abc')).toBe(errorOnlyNumbersMessage)
    expect(onlyNumbers('12 34')).toBe(errorOnlyNumbersMessage)
    expect(onlyNumbers('12.34')).toBe(errorOnlyNumbersMessage)
    expect(onlyNumbers('abc')).toBe(errorOnlyNumbersMessage)
    expect(onlyNumbers(123.45)).toBe(errorOnlyNumbersMessage)
    expect(onlyNumbers('', 'Custom message')).toBe('Custom message')

    expect(onlyNumbers('123456')).toBeUndefined()
    expect(onlyNumbers(7890)).toBeUndefined()
  })

  it('minLength validations', () => {
    const minLengthValue = 5
    const minLengthValidator = minLength(minLengthValue)

    expect(minLengthValidator()).toBe(errorMinLengthMessage)
    expect(minLengthValidator('')).toBe(errorMinLengthMessage)
    expect(minLengthValidator(' ')).toBe(errorMinLengthMessage)
    expect(minLengthValidator('1234')).toBe(errorMinLengthMessage)
    expect(minLengthValidator('abcd')).toBe(errorMinLengthMessage)
    expect(minLengthValidator('1234', 'Custom message')).toBe('Custom message')
    expect(minLengthValidator(1234)).toBe(errorMinLengthMessage)

    expect(minLengthValidator('12345')).toBeUndefined()
    expect(minLengthValidator('abcdef')).toBeUndefined()
    expect(minLengthValidator('1234567890')).toBeUndefined()
    expect(minLengthValidator(12345)).toBeUndefined()
  })

  it('maxLength validations', () => {
    const maxLengthValue = 5
    const maxLengthValidator = maxLength(maxLengthValue)

    expect(maxLengthValidator('123456')).toBe(errorMaxLengthMessage)
    expect(maxLengthValidator('abcdefg')).toBe(errorMaxLengthMessage)
    expect(maxLengthValidator(125456)).toBe(errorMaxLengthMessage)
    expect(maxLengthValidator('123456', 'Custom message')).toBe('Custom message')

    expect(maxLengthValidator()).toBeUndefined()
    expect(maxLengthValidator('12345')).toBeUndefined()
    expect(maxLengthValidator(12345)).toBeUndefined()
    expect(maxLengthValidator('abc')).toBeUndefined()
    expect(maxLengthValidator('')).toBeUndefined()
  })

  it('onlyLettersNumbersAccentsSpaces validations', () => {
    expect(onlyLettersNumbersAccentsSpaces('Invalid#Input')).toBe(errorOnlyLettersNumbersAccentsSpacesMessage)
    expect(onlyLettersNumbersAccentsSpaces('Invalid%Input')).toBe(errorOnlyLettersNumbersAccentsSpacesMessage)
    expect(onlyLettersNumbersAccentsSpaces('Invalid$Input')).toBe(errorOnlyLettersNumbersAccentsSpacesMessage)
    expect(onlyLettersNumbersAccentsSpaces('Invalid@Input')).toBe(errorOnlyLettersNumbersAccentsSpacesMessage)
    expect(onlyLettersNumbersAccentsSpaces('Invalid"Input')).toBe(errorOnlyLettersNumbersAccentsSpacesMessage)
    expect(onlyLettersNumbersAccentsSpaces('Invalid!Input')).toBe(errorOnlyLettersNumbersAccentsSpacesMessage)
    expect(onlyLettersNumbersAccentsSpaces('Invalid-Input')).toBe(errorOnlyLettersNumbersAccentsSpacesMessage)
    expect(onlyLettersNumbersAccentsSpaces('Invalid_Input')).toBe(errorOnlyLettersNumbersAccentsSpacesMessage)

    expect(onlyLettersNumbersAccentsSpaces()).toBeUndefined()
    expect(onlyLettersNumbersAccentsSpaces('')).toBeUndefined()
    expect(onlyLettersNumbersAccentsSpaces('ValidInput123')).toBeUndefined()
    expect(onlyLettersNumbersAccentsSpaces('Input With Spaces')).toBeUndefined()
    expect(onlyLettersNumbersAccentsSpaces('Texto com acentuação áéíóú çãõ')).toBeUndefined()
    expect(onlyLettersNumbersAccentsSpaces(12345)).toBeUndefined()
  })

  it('alphanumeric validations', () => {
    expect(alphanumeric('Invalid#Input')).toBe(errorAlphanumericMessage)
    expect(alphanumeric('Invalid Input')).toBe(errorAlphanumericMessage)
    expect(alphanumeric('Invalid$Input')).toBe(errorAlphanumericMessage)
    expect(alphanumeric('Invalid@Input')).toBe(errorAlphanumericMessage)
    expect(alphanumeric('Invalid-Input')).toBe(errorAlphanumericMessage)
    expect(alphanumeric('Invalid_Input')).toBe(errorAlphanumericMessage)

    expect(alphanumeric()).toBeUndefined()
    expect(alphanumeric('')).toBeUndefined()
    expect(alphanumeric('ValidInput123')).toBeUndefined()
    expect(alphanumeric('AnotherValidInput456')).toBeUndefined()
    expect(alphanumeric(12345)).toBeUndefined()
  })

  it('minAge validations', () => {
    const minAgeValue = 18
    const minAgeValidator = minAge(minAgeValue)

    const today = new Date()
    const eighteenYears = new Date(today.getFullYear() - 18, today.getMonth(), today.getDate() - 1)
    const seventeenYears = new Date(today.getFullYear() - 18, today.getMonth(), today.getDate() + 1)

    const formatDate = (date: Date) => {
      const year = date.getFullYear()
      const month = String(date.getMonth() + 1).padStart(2, '0')
      const day = String(date.getDate()).padStart(2, '0')
      return `${year}-${month}-${day}`
    }

    expect(minAgeValidator(formatDate(seventeenYears))).toBe(errorMinAgeMessage)
    expect(minAgeValidator(formatDate(seventeenYears), 'Custom message')).toBe('Custom message')
    expect(minAgeValidator('invalid-date')).toBe(errorMinAgeMessage)

    expect(minAgeValidator(formatDate(eighteenYears))).toBeUndefined()
    expect(minAgeValidator('2000-01-01')).toBeUndefined()
  })

  it('compose validations', () => {
    const composedValidator = compose(required, email)

    expect(composedValidator()).toBe(errorRequiredMessage)
    expect(composedValidator('')).toBe(errorRequiredMessage)
    expect(composedValidator('invalid-email')).toBe(errorEmailMessage)
    expect(composedValidator('invalid-email', 'Custom message')).toBe('Custom message')

    expect(composedValidator('asd@asd.com')).toBeUndefined()
  })

  it('length validations', () => {
    const lengthValidator = length(5)

    expect(lengthValidator()).toBe(errorLengthMessage)
    expect(lengthValidator('')).toBe(errorLengthMessage)
    expect(lengthValidator('1234')).toBe(errorLengthMessage)
    expect(lengthValidator('123456')).toBe(errorLengthMessage)
    expect(lengthValidator(1234)).toBe(errorLengthMessage)
    expect(lengthValidator(123456)).toBe(errorLengthMessage)
    expect(lengthValidator('1234', 'Custom message')).toBe('Custom message')

    expect(lengthValidator('12345')).toBeUndefined()
    expect(lengthValidator(12345)).toBeUndefined()
  })
})
