import { useId, useMemo, useState } from "react"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Alert, AlertDescription } from "@/components/ui/alert"

import { DEMO_CURRENCIES } from "../model/mock"
import type { CurrencyPair } from "../model/types"

import { AmountField } from "./components/AmountField"
import { Currencies } from "./components/Currencies"
import { ConversionLine } from "./components/ConversionLine"

export function CurrencyConverter() {
    const amountId = useId()
    const fromId = useId()
    const toId = useId()

    const currencies = useMemo(() => DEMO_CURRENCIES, [])

    const [amount, setAmount] = useState("100")
    const [pair, setPair] = useState<CurrencyPair>({
        from: "USD",
        to: "EUR",
    })

    // demo-only
    const result = "91.23"
    const status: "idle" | "loading" | "error" = "idle"

    const errorMessage =
        status === "error" ? "Something went wrong. Please try again." : null

    return (
        <div className="min-h-screen bg-muted/40">
            <div className="mx-auto max-w-xl px-4 py-8">
                <Card>
                    <CardHeader>
                        <CardTitle>Currency Converter</CardTitle>
                    </CardHeader>

                    <CardContent className="space-y-6">
                        <AmountField
                            id={amountId}
                            value={amount}
                            onChange={setAmount}
                        />

                        <Currencies
                            fromId={fromId}
                            toId={toId}
                            pair={pair}
                            currencies={currencies}
                            onChange={setPair}
                        />

                        <div className="rounded-lg border bg-background p-4">
                            <div className="text-sm text-muted-foreground">Conversion</div>

                            <ConversionLine
                                amount={amount}
                                from={pair.from}
                                to={pair.to}
                                result={result}
                            />

                            <div className="mt-2 text-xs text-muted-foreground">
                                {status === "loading" ? "Converting…" : " "}
                            </div>
                        </div>

                        <div aria-live="polite">
                            {errorMessage && (
                                <Alert variant="destructive">
                                    <AlertDescription>{errorMessage}</AlertDescription>
                                </Alert>
                            )}
                        </div>
                    </CardContent>
                </Card>
            </div>
        </div>
    )
}