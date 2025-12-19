import { Field } from "./Field"
import { useCurrencyConverterContext } from "../CurrencyConverterProvider"
import {JSX} from "react";

type ResultViewState = "empty" | "loading" | "ready"

const renderResult: Record<ResultViewState,
    (ctx: {
        amount: string
        from: string
        to: string
        result: number | null
    }) => JSX.Element
> = {
    empty: () => (
        <span className="text-muted-foreground">Insert amount to see the result</span>
    ),
    loading: () => (
        <span className="text-muted-foreground">Converting…</span>
    ),
    ready: ({ amount, from, to, result }) => (
        <span>{amount} {from} = {result ?? "—"} {to}</span>
    ),
}

export function ResultSection() {
    const { amount, from, to, result, isConverting } = useCurrencyConverterContext();

    const viewState: ResultViewState =
        amount.trim() === ""
            ? "empty"
            : isConverting
                ? "loading"
                : "ready"

    return (
        <Field label="Result" htmlFor="result">
            <div
                id="result"
                className="rounded-md border bg-background px-3 py-2 text-sm"
                aria-live="polite"
                role="status"
            >
                {renderResult[viewState]({ amount, from, to, result })}
            </div>
        </Field>
    )
}