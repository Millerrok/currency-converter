import { useCurrencyConverterContext } from "./CurrencyConverterProvider"

export function ResultSection() {
    const { amount, from, to, result } = useCurrencyConverterContext()

    const displayAmount = amount?.trim() ? amount : "—"
    const displayResult = result === null ? "—" : String(result)

    return (
        <div className="rounded-md border p-4 text-sm">
            <div className="font-medium">Conversion</div>
            <div className="mt-2">
                {displayAmount} {from} = {displayResult} {to}
            </div>
        </div>
    )
}