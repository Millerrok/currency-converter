type Props = {
    amount: string
    from: string
    to: string
    result: string
}

export function ConversionLine({ amount, from, to, result }: Props) {
    return (
        <div className="mt-1 flex flex-wrap items-baseline gap-x-3 gap-y-1">
      <span className="text-2xl font-semibold">
        {amount || "0"} {from}
      </span>

            <span className="text-2xl font-semibold text-muted-foreground">=</span>

            <span className="text-2xl font-semibold">
        {result} {to}
      </span>
        </div>
    )
}