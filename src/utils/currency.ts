
const currencyFormatter = new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
});

export function formatCurrency(cents: number): string {
    return currencyFormatter.format(cents / 100);
}

export function parseCurrency(input: string): number | null {
    const cleaned = input.trim();

    if (!/^(?:\d+(?:\.\d{0,2})?|\.\d{1,2})$/.test(cleaned)) {
        return null;
    }

    const [dollars = '0', decimal = ''] = cleaned.split('.');

    const cents =
        Number(dollars) * 100 +
        Number(decimal.padEnd(2, '0'));

    if (!Number.isSafeInteger(cents) || cents < 0) {
        return null;
    }

    return cents;
}

export function formatAmountForInput(cents: number): string {
    return (cents / 100).toFixed(2);
}
