export interface PricingCalculation {
  amount: number;
  fee: number;
  settlement: number;
}

export function calculatePricing(
  amount: number,
  feeRate: number
): PricingCalculation {
  const fee = amount * feeRate;
  const settlement = amount - fee;

  return {
    amount,
    fee: Math.max(0, fee),
    settlement: Math.max(0, settlement),
  };
}

export function formatCurrency(amount: number, currency: string = 'NGN'): string {
  return new Intl.NumberFormat('en-NG', {
    style: 'currency',
    currency: currency,
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount);
}

export function parseAmount(value: string): number {
  // Remove any non-numeric characters except decimal point
  const cleaned = value.replace(/[^\d.]/g, '');
  const parsed = parseFloat(cleaned);
  return isNaN(parsed) ? 0 : parsed;
}
