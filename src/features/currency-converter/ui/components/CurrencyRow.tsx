import {Button} from "@/components/ui/button";
import {Field} from "./Field";
import {CurrencySelect} from "./CurrencySelect";
import {useCurrencyConverterContext} from "../CurrencyConverterProvider";

export function CurrencyRow() {
    const {
        currencies,
        isCurrenciesLoading,
        from,
        to,
        setFrom,
        setTo,
        swap
    } = useCurrencyConverterContext();

    return (
        <div className="grid grid-cols-[1fr_auto_1fr] items-end">
            <Field label="From" htmlFor="from">
                <CurrencySelect
                    id="from"
                    value={from}
                    currencies={currencies}
                    onChange={setFrom}
                    disabled={isCurrenciesLoading}
                    className="w-full"
                />
            </Field>

            <Button
                type="button"
                variant="gost"
                className="h-10 w-10 mx-2 self-end"
                onClick={swap}
                disabled={isCurrenciesLoading}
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
                    disabled={isCurrenciesLoading}
                />
            </Field>
        </div>
    )
}
