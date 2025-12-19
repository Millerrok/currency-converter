import {useCurrencyConverterContext} from "../CurrencyConverterProvider"

export function Status() {
    const {error} = useCurrencyConverterContext()

    if (error) {
        return <p className="text-sm text-destructive">{error}</p>
    }

    return null
}
