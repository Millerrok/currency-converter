import {Input} from "@/components/ui/input"
import {Field} from "./Field"
import {useCurrencyConverterContext} from "../CurrencyConverterProvider"

const AMOUNT_REGEX = /^[0-9]*[.,]?[0-9]*$/;

export function AmountField() {
    const {amount, setAmount} = useCurrencyConverterContext();

    function handleChange(value: string) {
        if (value === "" || AMOUNT_REGEX.test(value)) {
            setAmount(value)
        }
    }

    const showHint = !(amount.trim());

    return (
        <Field label="Amount" htmlFor="amount">
            <Input
                id="amount"
                value={amount}
                onChange={(e) => handleChange(e.target.value)}
                inputMode="decimal"
                placeholder="Enter amount"
            />
            <>
                {showHint && (
                    <p className="text-sm text-muted-foreground">
                        Insert amount to convert
                    </p>
                )}
            </>
        </Field>
    )
}