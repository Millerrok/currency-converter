import {useQuery} from "@tanstack/react-query"
import {getCurrencies} from "../api/currencyApi"
import {DEFAULT_CURRENCIES} from "@/features/currency-converter/model/defaultCurrencies.ts";
import type {CurrencyApiDto} from "@/features/currency-converter/api/types.ts";

export function useCurrenciesQuery() {
    console.log('useCurrenciesQuery');

    return useQuery({
        queryKey: ["currencies"],
        queryFn: ({signal}) => getCurrencies(signal),
        placeholderData: DEFAULT_CURRENCIES as CurrencyApiDto[],
    })
}