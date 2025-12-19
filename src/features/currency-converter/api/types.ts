export type CurrencyApiDto = {
    id: number
    name: string
    short_code: string
    code: string
    precision: number
    subunit: number
    symbol: string
    symbol_first: boolean
    decimal_mark: string
    thousands_separator: string
}

export type CurrenciesResponse = {
    meta: { code: number; disclaimer?: string }
    response: CurrencyApiDto[]
}

export type ConvertResponse = {
    meta: { code: number }
    response: any
}