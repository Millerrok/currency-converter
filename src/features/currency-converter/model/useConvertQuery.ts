import {useQuery} from "@tanstack/react-query"
import {convertCurrency} from "../api/currencyApi"

type convertQueryProps = {
    amount: number | null
    from: string
    to: string
};

export function useConvertQuery({amount, from, to}: convertQueryProps) {
    console.log(amount, from, to);
    const enabled = !!(amount && from && to);

    return useQuery({
        queryKey: ["convert", from, to, amount],
        enabled,
        queryFn: ({signal}) =>
            convertCurrency({
                from,
                to,
                amount: amount!, // safe because enabled
                signal,
            }),
    });
}