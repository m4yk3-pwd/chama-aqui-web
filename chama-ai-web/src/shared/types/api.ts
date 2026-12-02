export interface Page<T> {
  content: T[]
  page: {
    size: number
    number: number
    totalElements: number
    totalPages: number
  }
}

export interface ErrorMessage {
  code: number
  status: string
  message: string
  details?: { field: string; message: string }[] | null
}

export interface Tokens {
  accessToken: string
  refreshToken: string
  tipo: string
  expiraEmSegundos: number
}
