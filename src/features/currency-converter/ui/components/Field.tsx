import type { ReactNode } from "react"
import { Label } from "@/components/ui/label"

type Props = {
    label: string
    htmlFor: string
    children: ReactNode
};
export function Field({ label, htmlFor, children }: Props) {
    return (
        <div className="space-y-2">
            <Label htmlFor={htmlFor}>{label}</Label>
            {children}
        </div>
    )
}