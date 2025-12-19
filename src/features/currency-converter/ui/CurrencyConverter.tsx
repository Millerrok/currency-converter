import {CurrencyConverterProvider} from "./CurrencyConverterProvider"
import {AmountField, CurrencyRow, Status, ResultSection} from "./components"
import {Card, CardContent, CardHeader, CardTitle} from "@/components/ui/card";

export function CurrencyConverter() {
    return (
        <CurrencyConverterProvider>
            <Card>
                <CardHeader>
                    <CardTitle>Currency Converter</CardTitle>
                </CardHeader>

                <CardContent className="space-y-6">
                    <Status/>
                    <AmountField/>
                    <CurrencyRow/>
                    <ResultSection/>
                </CardContent>
            </Card>
        </CurrencyConverterProvider>
    )
}