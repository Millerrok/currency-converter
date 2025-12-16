import {Button} from "@/components/ui/button"
import type {Currency, CurrencyPair} from "../../model/types"
import {CurrencySelect} from "./CurrencySelect"

type Props = {
    fromId: string
    toId: string
    pair: CurrencyPair
    currencies: Currency[]
    onChange: (next: CurrencyPair) => void
}

export function Currencies({
                               fromId,
                               toId,
                               pair,
                               currencies,
                               onChange,
                           }: Props) {
    function setFrom(from: string) {
        onChange({from, to: pair.to})
    }

    function setTo(to: string) {
        onChange({from: pair.from, to})
    }

    function swap() {
        onChange({from: pair.to, to: pair.from})
    }

    return (
        <div className="grid w-full grid-cols-[1fr_auto_1fr] items-center gap-2">
            <CurrencySelect
                id={fromId}
                label="From"
                value={pair.from}
                currencies={currencies}
                onChange={setFrom}
            />

            <Button
                type="button"
                variant="ghost"
                onClick={swap}
                className="h-10 w-10 self-end"
                aria-label="Swap currencies"
            >
                ⇅
            </Button>

            <CurrencySelect
                id={toId}
                label="To"
                value={pair.to}
                currencies={currencies}
                onChange={setTo}
            />
        </div>
    )
}