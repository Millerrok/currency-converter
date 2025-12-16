import {CurrencyConverter} from "@/features/currency-converter/ui/CurrencyConverter.tsx";
import {Button} from "@/components/ui/button.tsx";

function App() {

    return (
        <>
            <CurrencyConverter/>
            <div className="flex min-h-svh flex-col items-center justify-center">
                <Button>Click me</Button>
            </div>
        </>
    )
}

export default App
