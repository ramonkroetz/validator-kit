# validator-kit

A comprehensive collection of validation utilities for Brazilian documents (CPF, CNPJ), file validation, and form data validation with customizable messages.

## Installation

```bash
npm install github:ramonkroetz/validator-kit#v1.0.0
```

## Features

- ✅ CPF validation (Brazilian individual tax ID)
- ✅ CNPJ validation (Brazilian company tax ID)
- ✅ File validation (PNG, JPEG, PDF)
- ✅ Form validation utilities (email, URL, dates, numbers, passwords, etc.)
- ✅ Customizable error messages
- ✅ TypeScript support
- ✅ Zero dependencies (except `dayjs` and `zod`)

## Usage

### CPF Validation

Validate Brazilian CPF (Cadastro de Pessoas Físicas) numbers:

```typescript
import { isValidCpf } from 'validator-kit'

// With mask
isValidCpf('123.456.789-10') // returns boolean

// Without mask
isValidCpf('12345678910') // returns boolean

// With number
isValidCpf(12345678910) // returns boolean
```

### CNPJ Validation

Validate Brazilian CNPJ (Cadastro Nacional da Pessoa Jurídica) numbers:

```typescript
import { isValidCnpj } from 'validator-kit'

// With mask
isValidCnpj('11.222.333/0001-81') // returns boolean

// Without mask
isValidCnpj('11222333000181') // returns boolean
```

### File Validation

Validate file types and get data URLs for PNG, JPEG, and PDF files:

```typescript
import { validateFileAndGetDataURL } from 'validator-kit'

const file = new File(['content'], 'document.pdf', { type: 'application/pdf' })

const result = await validateFileAndGetDataURL(file, 'application/pdf')
// Returns:
// {
//   isValid: boolean,
//   dataURL: string | ArrayBuffer | null
// }

if (result.isValid) {
  console.log('File is valid:', result.dataURL)
}
```

Supported MIME types:
- `'image/png'`
- `'image/jpeg'`
- `'application/pdf'`

### Form Validations

Configure default validation messages globally:

```typescript
import { configureValidations } from 'validator-kit'

configureValidations({
  dateFormat: 'DD/MM/YYYY',
  defaultMessages: {
    required: 'This field is required',
    email: 'Please enter a valid email',
    cpf: 'Please enter a valid CPF',
    cnpj: 'Please enter a valid CNPJ',
    number: 'Please enter a valid number',
    minLength: 'Minimum length is {min}',
    maxLength: 'Maximum length is {max}',
  },
})
```

#### Available Validators

```typescript
import {
  required,
  email,
  number,
  cpf,
  cnpj,
  cpfOrCnpj,
  date,
  url,
  min,
  max,
  confirmPassword,
  onlyNumbers,
  minLength,
  maxLength,
  onlyLettersNumbersAccentsSpaces,
  alphanumeric,
  minAge,
  length,
  compose,
} from 'validator-kit'

// Required field (direct call)
required('') // returns error message
required('value') // returns undefined

// Email validation (direct call)
email('invalid-email') // returns error message
email('user@example.com') // returns undefined

// CPF validation (direct call)
cpf('123.456.789-10') // returns undefined if valid
cpf('invalid') // returns error message

// CNPJ validation (direct call)
cnpj('11.222.333/0001-81') // returns undefined if valid
cnpj('invalid') // returns error message

// CPF or CNPJ (direct call)
cpfOrCnpj('123.456.789-10') // returns undefined if valid
cpfOrCnpj('11.222.333/0001-81') // returns undefined if valid

// Date validation (returns a function)
const validateDate = date('DD/MM/YYYY') // returns a validator function
validateDate('15/01/2024') // returns undefined if valid
validateDate('invalid-date') // returns error message

// URL validation (direct call)
url('https://example.com') // returns undefined if valid
url('not a url') // returns error message

// Number validation (direct call)
number('123') // returns undefined if valid
number('abc') // returns error message

// Min value validation (returns a function)
const validateMin = min(5)
validateMin(10) // returns undefined if 10 >= 5
validateMin(3) // returns error message

// Max value validation (returns a function)
const validateMax = max(100)
validateMax(50) // returns undefined if 50 <= 100
validateMax(150) // returns error message

// Only numbers (direct call)
onlyNumbers('12345') // returns undefined if valid
onlyNumbers('123abc') // returns error message

// Min length validation (returns a function)
const validateMinLength = minLength(3)
validateMinLength('hello') // returns undefined if valid
validateMinLength('hi') // returns error message

// Max length validation (returns a function)
const validateMaxLength = maxLength(10)
validateMaxLength('hello') // returns undefined if valid
validateMaxLength('this is a very long string') // returns error message

// Only letters, numbers, accents and spaces (direct call)
onlyLettersNumbersAccentsSpaces('Hello 123 café') // returns undefined
onlyLettersNumbersAccentsSpaces('Hello @123') // returns error message

// Alphanumeric (no spaces, accents, or special characters) (direct call)
alphanumeric('hello123') // returns undefined if valid
alphanumeric('hello 123') // returns error message

// Password confirmation (returns a function)
const validateConfirmPassword = confirmPassword('password123')
validateConfirmPassword('password123') // returns undefined if match
validateConfirmPassword('different') // returns error message

// Minimum age validation (returns a function)
const validateMinAge = minAge(18, 'DD/MM/YYYY')
validateMinAge('15/05/1995') // returns undefined if age >= 18
validateMinAge('15/05/2010') // returns error message

// Exact length validation (returns a function)
const validateLength = length(5)
validateLength('12345') // returns undefined if length === 5
validateLength('1234') // returns error message

// Compose validations (returns a function)
const validateRequiredEmail = compose(required, email)
validateRequiredEmail('') // returns required error message
validateRequiredEmail('invalid-email') // returns email error message
validateRequiredEmail('user@example.com') // returns undefined
```

### Custom Error Messages

Pass custom error messages to any validator:

```typescript
import { required, email, cpf } from 'validator-kit'

const error1 = required('', 'Campo obrigatório')
const error2 = email('invalid', 'Email inválido')
const error3 = cpf('invalid', 'CPF inválido')
```

## Example: Form Validation

```typescript
import {
  required,
  email,
  minLength,
  cpf,
  confirmPassword,
  configureValidations,
} from 'validator-kit'

// Configure globally
configureValidations({
  dateFormat: 'DD/MM/YYYY',
  defaultMessages: {
    required: 'Este campo é obrigatório',
    email: 'Email inválido',
    cpf: 'CPF inválido',
  },
})

## License

ISC