export function parseAmount(raw: string): number {
    const normalized = raw.replace(',', '.').trim();

    if (!normalized) {
        return 0;
    }

    const n = Number(normalized);

    return !Number.isFinite(n) || n < 0 ? 0 : n;
}