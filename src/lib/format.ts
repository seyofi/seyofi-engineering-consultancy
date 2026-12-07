/** Western digits with thousands separators, as Saudi drawings and invoices use. */
export const formatNumber = (value: number) => new Intl.NumberFormat('en-US', { maximumFractionDigits: 2 }).format(value);
