import type {Currency} from "../model/types.ts"
import type {CurrencyApiDto} from "./types.ts"

export const mapCurrency = (dto: CurrencyApiDto): Currency => ({
    id: dto.id,
    name: dto.name,
    code: dto.short_code,
})
