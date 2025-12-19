import { Button } from "@/components/ui/button"
import { Field } from "./Field"
import { CurrencySelect } from "./CurrencySelect"
import { useCurrencyConverterContext } from "./CurrencyConverterProvider"

export function CurrencyRow() {
    const { currencies, currenciesStatus, from, to, setFrom, setTo, swap } =
        useCurrencyConverterContext()

    const disabled = currenciesStatus === "loading"

    return (
        <div className="grid grid-cols-[1fr_auto_1fr] items-end gap-2">
            <Field label="From" htmlFor="from">
                <CurrencySelect
                    id="from"
                    value={from}
                    currencies={currencies}
                    onChange={setFrom}
                    disabled={disabled}
                />
            </Field>

            <Button
                type="button"
                variant="outline"
                className="mb-1"
                onClick={swap}
                disabled={disabled}
                aria-label="Swap currencies"
            >
                ⇅
            </Button>

            <Field label="To" htmlFor="to">
                <CurrencySelect
                    id="to"
                    value={to}
                    currencies={currencies}
                    onChange={setTo}
                    disabled={disabled}
                />
            </Field>
        </div>
    )
}