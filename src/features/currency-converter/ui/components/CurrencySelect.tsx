import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select"

import type { Currency } from "../../model/types"

type Props = {
    id: string
    label: string
    value: string
    currencies: Currency[]
    onChange: (next: string) => void
}

export function CurrencySelect({
                                   id,
                                   label,
                                   value,
                                   currencies,
                                   onChange,
                               }: Props) {
    return (
        <div className="space-y-2">
            <label htmlFor={id} className="text-sm font-medium">
                {label}
            </label>

            <Select value={value} onValueChange={onChange}>
                <SelectTrigger id={id} className="w-full">
                    <SelectValue placeholder="Select currency" />
                </SelectTrigger>
                <SelectContent>
                    {currencies.map((c) => (
                        <SelectItem key={c.id} value={c.code}>
                            {c.code} — {c.name}
                        </SelectItem>
                    ))}
                </SelectContent>
            </Select>
        </div>
    )
}