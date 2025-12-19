import * as React from "react"
import {Check, ChevronUp, ChevronDown} from "lucide-react"
import {cn} from "@/lib/utils"
import {Button} from "@/components/ui/button"
import {
    Command,
    CommandEmpty,
    CommandInput,
    CommandItem,
    CommandList,
} from "@/components/ui/command"
import {Popover, PopoverContent, PopoverTrigger} from "@/components/ui/popover"

import type {Currency} from "../../model/types"

type Props = {
    value: string
    currencies: Currency[]
    onChange: (code: string) => void
    disabled?: boolean
}

export function CurrencySelect({value, currencies, onChange, disabled}: Props) {
    const [open, setOpen] = React.useState(false)

    const selected = React.useMemo(
        () => currencies.find((c) => c.code === value) ?? null,
        [currencies, value]
    )

    const label = selected ? `${selected.code} — ${selected.name}` : "Select currency"

    return (
        <Popover open={open} onOpenChange={setOpen}>
            <PopoverTrigger asChild>
                <Button
                    variant="outline"
                    role="combobox"
                    aria-expanded={open}
                    className="w-55 justify-between"
                    disabled={disabled}
                >
                    <span className="truncate">{label}</span>
                    <span className="ml-2 text-2xl opacity-50" aria-hidden="true">
                        {open ? <ChevronUp className="opacity-50"/> : <ChevronDown className="opacity-50"/>}
                    </span>
                </Button>
            </PopoverTrigger>

            <PopoverContent className="w-[--radix-popover-trigger-width] p-0" align="start">
                <Command>
                    <CommandInput placeholder="Search currency..."/>
                    <CommandEmpty>No currency found.</CommandEmpty>

                    <CommandList className="max-h-60">
                        {currencies.map((c) => {
                            const itemLabel = `${c.code} — ${c.name}`
                            const isSelected = c.code === value

                            return (
                                <CommandItem
                                    key={c.code}
                                    value={itemLabel}
                                    onSelect={() => {
                                        onChange(c.code)
                                        setOpen(false)
                                    }}
                                >
                                    <Check className={cn("mr-2 h-4 w-4", isSelected ? "opacity-100" : "opacity-0")}/>
                                    <span className="truncate">{itemLabel}</span>
                                </CommandItem>
                            )
                        })}
                    </CommandList>
                </Command>
            </PopoverContent>
        </Popover>
    )
}