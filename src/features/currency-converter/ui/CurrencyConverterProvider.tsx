import { createContext, useContext, type ReactNode } from "react"
import { useCurrencyConverter } from "../model/useCurrencyConverter"

type Ctx = ReturnType<typeof useCurrencyConverter>
const CurrenciesCtx = createContext<Ctx | null>(null)

export function CurrencyConverterProvider({ children }: { children: ReactNode }) {
    const value = useCurrencyConverter()
    return <CurrenciesCtx.Provider value={value}>{children}</CurrenciesCtx.Provider>
}

export function useCurrencyConverterContext() {
    const ctx = useContext(CurrenciesCtx)
    if (!ctx) throw new Error("useCurrencyConverterContext must be used within CurrencyConverterProvider")
    return ctx
}
