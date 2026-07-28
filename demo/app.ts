import {
  required,
  email,
  cpf,
  cnpj,
  cpfOrCnpj,
  number,
  url,
  min,
  max,
  minLength,
  maxLength,
  length,
  onlyNumbers,
  alphanumeric,
  onlyLettersNumbersAccentsSpaces,
  date,
  minAge,
  confirmPassword,
  compose,
  isValidCpf,
  isValidCnpj,
  validateFileAndGetDataURL,
  configureValidations,
} from 'validator-kit'

configureValidations({
  dateFormat: 'DD/MM/YYYY',
  defaultMessages: {
    required: () => 'Required field',
    email: () => 'Invalid email',
    cpf: () => 'Invalid CPF',
    cnpj: () => 'Invalid CNPJ',
    cpfOrCnpj: () => 'Invalid CPF or CNPJ',
    number: () => 'Must be a number',
    url: () => 'Invalid URL',
    date: () => 'Invalid date',
    minAge: () => 'Underage not allowed',
    confirmPassword: () => 'Passwords do not match',
    onlyNumbers: () => 'Numbers only',
    minLength: () => 'Minimum length not reached',
    maxLength: () => 'Maximum length exceeded',
    length: () => 'Invalid character count',
    alphanumeric: () => 'Letters and numbers only',
    onlyLettersNumbersAccentsSpaces: () => 'Invalid character',
    min: () => 'Value below minimum',
    max: () => 'Value above maximum',
  },
})

const nameValidator = compose(required, minLength(3), maxLength(100))
const emailValidator = compose(required, email)
const urlValidator = compose(url)
const cpfValidator = compose(cpf)
const cnpjValidator = compose(cnpj)
const cpfOrCnpjValidator = compose(cpfOrCnpj)
const dobValidator = compose(required, date('DD/MM/YYYY'), minAge(18, 'DD/MM/YYYY'))
const passwordValidator = compose(required, minLength(6))
const confirmValidator = (value?: string | number) => {
  const password = getVal('password')
  return compose(required, confirmPassword(password))(value)
}
const ageValidator = compose(number, min(18), max(120))
const phoneValidator = compose(onlyNumbers, length(11))
const usernameValidator = compose(required, alphanumeric, minLength(3), maxLength(20))
const addressValidator = compose(required, onlyLettersNumbersAccentsSpaces)

function getVal(id: string): string {
  return (document.getElementById(id) as HTMLInputElement).value
}

function setError(id: string, msg: string | undefined) {
  document.getElementById(id)!.textContent = msg ?? ''
}

const fields: [string, (value?: string | number) => string | undefined, string][] = [
  ['name', nameValidator, 'name-error'],
  ['email', emailValidator, 'email-error'],
  ['url', urlValidator, 'url-error'],
  ['cpf', cpfValidator, 'cpf-error'],
  ['cnpj', cnpjValidator, 'cnpj-error'],
  ['cpfOrCnpj', cpfOrCnpjValidator, 'cpfOrCnpj-error'],
  ['dob', dobValidator, 'dob-error'],
  ['password', passwordValidator, 'password-error'],
  ['confirmPassword', () => confirmValidator(getVal('confirmPassword')), 'confirm-password-error'],
  ['age', ageValidator, 'age-error'],
  ['phone', phoneValidator, 'phone-error'],
  ['username', usernameValidator, 'username-error'],
  ['address', addressValidator, 'address-error'],
]

for (const [id, validator, errorId] of fields) {
  const input = document.getElementById(id) as HTMLInputElement
  input.addEventListener('blur', () => setError(errorId, validator(getVal(id))))
}

document.getElementById('demo-form')!.addEventListener('submit', (e) => {
  e.preventDefault()

  for (const [id, validator, errorId] of fields) {
    setError(errorId, validator(getVal(id)))
  }
})

document.getElementById('cpf-direct')!.addEventListener('input', (e) => {
  const target = e.target as HTMLInputElement
  const result = document.getElementById('cpf-direct-result')!
  const valid = isValidCpf(target.value)
  result.textContent = target.value.length === 0 ? '' : valid ? 'Valid' : 'Invalid'
  result.style.color = valid ? '#1a9e4a' : '#e03c3c'
})

document.getElementById('cnpj-direct')!.addEventListener('input', (e) => {
  const target = e.target as HTMLInputElement
  const result = document.getElementById('cnpj-direct-result')!
  const valid = isValidCnpj(target.value)
  result.textContent = target.value.length === 0 ? '' : valid ? 'Valid' : 'Invalid'
  result.style.color = valid ? '#1a9e4a' : '#e03c3c'
})

document.getElementById('file-input')!.addEventListener('change', async (e) => {
  const target = e.target as HTMLInputElement
  const file = target.files?.[0]
  const result = document.getElementById('file-result')!

  if (!file) {
    result.textContent = ''
    const oldPreview = result.parentElement?.querySelector('.file-preview')
    oldPreview?.remove()
    return
  }

  const mimeType = file.type as 'image/png' | 'image/jpeg'
  const validation = await validateFileAndGetDataURL(file, mimeType)

  result.textContent = validation.isValid ? 'Valid file' : 'Invalid file type'
  result.style.color = validation.isValid ? '#1a9e4a' : '#e03c3c'

  const oldPreview = result.parentElement?.querySelector('.file-preview')
  oldPreview?.remove()

  if (validation.isValid && typeof validation.dataURL === 'string') {
    const img = document.createElement('img')
    img.src = validation.dataURL
    img.className = 'file-preview'
    result.parentElement?.appendChild(img)
  }
})
