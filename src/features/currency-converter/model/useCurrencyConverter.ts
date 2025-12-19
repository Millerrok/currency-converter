import {useMemo, useRef, useState} from "react"
import {useCurrenciesQuery} from "./useCurrenciesQuery"
import {useConvertQuery} from "./useConvertQuery"
import {parseAmount} from "./amount"
import {useDebouncedValue} from "@/shared/hooks/useDebouncedValue.ts";
import {DEFAULT_CURRENCIES} from "@/features/currency-converter/model/defaultCurrencies.ts";

export function useCurrencyConverter() {
    const currenciesQuery = useCurrenciesQuery()

    const [amount, setAmount] = useState("100")
    const [from, setFrom] = useState(DEFAULT_CURRENCIES[0].code) // UDS
    const [to, setTo] = useState(DEFAULT_CURRENCIES[1].code)     // EUR

    const debouncedAmount = useDebouncedValue(amount, 300)
    const amountNumber = useMemo(() => parseAmount(debouncedAmount), [debouncedAmount])

    const convertQuery = useConvertQuery({
        amount: amountNumber,
        from,
        to,
    })

    const swap = () => {
        setFrom(to)
        setTo(from)
    }

    const error =
        (currenciesQuery.error instanceof Error ? currenciesQuery.error.message : null) ??
        (convertQuery.error instanceof Error ? convertQuery.error.message : null) ??
        null

    return {
        // data
        currencies: currenciesQuery.data ?? [],
        result: convertQuery.data?.result ?? 0,
        amount,
        from,
        to,

        // actions
        setAmount,
        setFrom,
        setTo,
        swap,

        // view flags
        isCurrenciesLoading: currenciesQuery.isLoading,
        isConverting: convertQuery.isFetching,
        error,
    }
}
