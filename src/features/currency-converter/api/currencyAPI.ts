import {http} from "@/shared/api/http"
import type {Currency} from "../model/types"
import {mapCurrency} from "./mappers.ts"
import type {ConvertResponse, CurrenciesResponse} from "./types.ts"

export async function getCurrencies(signal?: AbortSignal): Promise<Currency[]> {
    const res = await http.get<CurrenciesResponse>("/currencies", {signal});

    return res.data.response.map(mapCurrency).sort((a, b) => a.code.localeCompare(b.code));
}

type convertCurrencyProps = {
    from: string
    to: string
    amount: number
    signal?: AbortSignal
}

export async function convertCurrency({from, to, amount, signal}: convertCurrencyProps): Promise<{ result: number }> {
    const res = await http.get<ConvertResponse>("/convert", {
        params: {from, to, amount},
        signal,
    });

    const result = Number(res.data.response.value.toFixed(2));

    return {result};
}