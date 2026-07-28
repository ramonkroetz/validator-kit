import dayjs from 'dayjs'
import customParseFormat from 'dayjs/plugin/customParseFormat'
import { z } from 'zod'

import { isValidCnpj } from './isValidCnpj'
import { isValidCpf } from './isValidCpf'

dayjs.extend(customParseFormat)

export type Value = string | number

type Config = {
  dateFormat: string
  defaultMessages?: {
    required?: (value?: Value) => string
    number?: (value?: Value) => string
    email?: (value?: Value) => string
    cpf?: (value?: Value) => string
    cnpj?: (value?: Value) => string
    cpfOrCnpj?: (value?: Value) => string
    date?: (value?: Value) => string
    url?: (value?: Value) => string
    min?: (value?: Value) => string
    max?: (value?: Value) => string
    confirmPassword?: (value?: Value) => string
    onlyNumbers?: (value?: Value) => string
    minLength?: (value?: Value) => string
    maxLength?: (value?: Value) => string
    onlyLettersNumbersAccentsSpaces?: (value?: Value) => string
    alphanumeric?: (value?: Value) => string
    minAge?: (value?: Value) => string
    length?: (value?: Value) => string
  }
}

let config: Config = {
  dateFormat: 'YYYY-MM-DD',
}

export const configureValidations = (newConfig: Config) => {
  config = newConfig
}

function getErrorMessage<T>(error: z.ZodError<T>) {
  return error.issues[0].message
}

export const compose = (...validations: ((value?: Value, customMessage?: string) => string | undefined)[]) => {
  return (value?: Value, customMessage?: string) => {
    for (const validation of validations) {
      const errorMessage = validation(value, customMessage)
      if (errorMessage) return errorMessage
    }
  }
}

export const required = (value?: Value, customMessage?: string) => {
  const message = customMessage || config.defaultMessages?.required?.(value)
  const valueStr = value === undefined ? '' : String(value).trim()

  const schema = z.string(message).nonempty(message)

  const { success, error } = schema.safeParse(valueStr)
  if (!success) return getErrorMessage(error)
}

export function number(value?: Value, customMessage?: string) {
  const message = customMessage || config.defaultMessages?.number?.(value)
  const schema = z.number(message)

  const { success, error } = schema.safeParse(value)
  if (!success) return getErrorMessage(error)
}

export function email(value?: Value, customMessage?: string) {
  const message = customMessage || config.defaultMessages?.email?.(value)
  const schema = z.email(message)
  const valueStr = value === undefined ? '' : String(value).trim()

  const { success, error } = schema.safeParse(valueStr)
  if (!success) return getErrorMessage(error)
}

export function cpf(value?: Value, customMessage?: string) {
  const message = customMessage || config.defaultMessages?.cpf?.(value)
  const valueStr = value === undefined ? '' : String(value).trim()
  const schema = z
    .string(message)
    .nonempty(message)
    .refine((val) => isValidCpf(val), { message })

  const { success, error } = schema.safeParse(valueStr)
  if (!success) return getErrorMessage(error)
}

export function cnpj(value?: Value, customMessage?: string) {
  const message = customMessage || config.defaultMessages?.cnpj?.(value)
  const valueStr = value === undefined ? '' : String(value).trim()
  const schema = z
    .string(message)
    .nonempty(message)
    .refine((val) => isValidCnpj(val), { message })

  const { success, error } = schema.safeParse(valueStr)
  if (!success) return getErrorMessage(error)
}

export function cpfOrCnpj(value?: Value, customMessage?: string) {
  const message = customMessage || config.defaultMessages?.cpfOrCnpj?.(value)
  const valueStr = value === undefined ? '' : String(value).trim()
  const schema = z
    .string(message)
    .nonempty(message)
    .refine((val) => isValidCpf(val) || isValidCnpj(val), { message })

  const { success, error } = schema.safeParse(valueStr)
  if (!success) return getErrorMessage(error)
}

export function date(customFormat?: string) {
  return (value?: Value, customMessage?: string) => {
    const message = customMessage || config.defaultMessages?.date?.(value)
    const valueStr = value === undefined ? '' : String(value).trim()
    const schema = z
      .string(message)
      .nonempty(message)
      .refine(
        (val) => {
          const format = customFormat || config.dateFormat
          const dateValue = dayjs(val, format)
          return dateValue.isValid() && dateValue.format(format) === val
        },
        { message },
      )

    const { success, error } = schema.safeParse(valueStr)
    if (!success) return getErrorMessage(error)
  }
}

export function url(value?: Value, customMessage?: string) {
  const message = customMessage || config.defaultMessages?.url?.(value)
  const valueStr = value === undefined ? '' : String(value).trim()
  const schema = z.url(message)

  const { success, error } = schema.safeParse(valueStr)
  if (!success) return getErrorMessage(error)
}

export function min(minValue: number) {
  return (value?: Value, customMessage?: string) => {
    const message = customMessage || config.defaultMessages?.min?.(value)
    const valueNumber = typeof value === 'number' ? value : Number(value)
    const schema = z.number(message).min(minValue, message)

    const { success, error } = schema.safeParse(valueNumber)
    if (!success) return getErrorMessage(error)
  }
}

export function max(maxValue: number) {
  return (value?: Value, customMessage?: string) => {
    const message = customMessage || config.defaultMessages?.max?.(value)
    const valueNumber = typeof value === 'number' ? value : Number(value?.trim() || NaN)
    const schema = z.number(message).max(maxValue, message)

    const { success, error } = schema.safeParse(valueNumber)
    if (!success) return getErrorMessage(error)
  }
}

export function confirmPassword(passwordValue?: Value) {
  return (value?: Value, customMessage?: string) => {
    const message = customMessage || config.defaultMessages?.confirmPassword?.(value)
    if (value !== passwordValue) {
      return message || 'Need a message'
    }
  }
}

export function onlyNumbers(value?: Value, customMessage?: string) {
  const NUMBER_REGEX = /^\d+$/
  const message = customMessage || config.defaultMessages?.onlyNumbers?.(value)
  const valueStr = value === undefined ? '' : String(value).trim()
  const schema = z.string(message).regex(NUMBER_REGEX, message)

  const { success, error } = schema.safeParse(valueStr)
  if (!success) return getErrorMessage(error)
}

export function minLength(minLengthValue: number) {
  return (value?: Value, customMessage?: string) => {
    const message = customMessage || config.defaultMessages?.minLength?.(value)
    const valueStr = value === undefined ? '' : String(value).trim()
    const schema = z.string(message).min(minLengthValue, message)

    const { success, error } = schema.safeParse(valueStr)
    if (!success) return getErrorMessage(error)
  }
}

export function maxLength(maxLengthValue: number) {
  return (value?: Value, customMessage?: string) => {
    const message = customMessage || config.defaultMessages?.maxLength?.(value)
    const valueStr = value === undefined ? '' : String(value).trim()
    const schema = z.string(message).max(maxLengthValue, message).optional()

    const { success, error } = schema.safeParse(valueStr)
    if (!success) return getErrorMessage(error)
  }
}

export function onlyLettersNumbersAccentsSpaces(value?: Value, customMessage?: string) {
  const ONLY_LETTERS_NUMBERS_ACCENTS_SPACES_REGEX = /^[a-zA-Z0-9 \u00C0-\u017F]*$/i
  const message = customMessage || config.defaultMessages?.onlyLettersNumbersAccentsSpaces?.(value)
  const valueStr = value === undefined ? '' : String(value).trim()
  const schema = z.string(message).regex(ONLY_LETTERS_NUMBERS_ACCENTS_SPACES_REGEX, message)

  const { success, error } = schema.safeParse(valueStr)
  if (!success) return getErrorMessage(error)
}

export function alphanumeric(value?: Value, customMessage?: string) {
  const ALPHANUMERIC_REGEX = /^[a-zA-Z0-9]*$/i
  const message = customMessage || config.defaultMessages?.alphanumeric?.(value)
  const valueStr = value === undefined ? '' : String(value).trim()
  const schema = z.string(message).regex(ALPHANUMERIC_REGEX, message)

  const { success, error } = schema.safeParse(valueStr)
  if (!success) return getErrorMessage(error)
}

export function minAge(minAgeValue: number, customFormat?: string) {
  return (value?: Value, customMessage?: string) => {
    const message = customMessage || config.defaultMessages?.minAge?.(value)
    const valueStr = value === undefined ? '' : String(value).trim()
    const schema = z
      .string(message)
      .nonempty(message)
      .refine(
        (val) => {
          const format = customFormat || config.dateFormat
          const dateValue = dayjs(val, format)
          return dateValue.add(minAgeValue, 'year').isBefore(dayjs())
        },
        { message },
      )

    const { success, error } = schema.safeParse(valueStr)
    if (!success) return getErrorMessage(error)
  }
}

export function length(size: number) {
  return (value?: Value, customMessage?: string) => {
    const message = customMessage || config.defaultMessages?.length?.(value)
    const valueStr = value === undefined ? '' : String(value).trim()
    const schema = z.string(message).length(size, message)

    const { success, error } = schema.safeParse(valueStr)
    if (!success) return getErrorMessage(error)
  }
}
