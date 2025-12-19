import {CurrencyConverter} from "@/features/currency-converter/ui/CurrencyConverter";

function App() {
    return (
        <>
            <div className="min-h-screen bg-muted/40">
                <div className="mx-auto max-w-xl px-4 py-8">
                    <CurrencyConverter/>
                </div>
            </div>
        </>
    )
}

export default App
