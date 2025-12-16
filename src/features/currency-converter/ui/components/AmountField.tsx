import { Input } from "@/components/ui/input"

type Props = {
    id: string
    value: string
    onChange: (next: string) => void
}

export function AmountField({ id, value, onChange }: Props) {
    return (
        <div className="space-y-2">
            <label htmlFor={id} className="text-sm font-medium">
                Amount
            </label>
            <Input
                id={id}
                inputMode="decimal"
                placeholder="0.00"
                value={value}
                onChange={(e) => onChange(e.target.value)}
            />
        </div>
    )
}