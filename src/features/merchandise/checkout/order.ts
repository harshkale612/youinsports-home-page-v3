import type { CartLine } from "@/types/merchandise";
import { CURRENCY, getProduct } from "@/data/merchandise/products";

/**
 * The order a checkout would place, and the one function that places it.
 *
 * Today the store is a demo: `submitOrder` waits a moment and returns a demo
 * reference. Nothing is sent, charged or stored. To go live, replace its body
 * with a call to a Server Action that re-prices the lines from the catalogue
 * on the server (never trust client prices), creates the order, and opens a
 * session with the payment provider — then return that status here. The
 * checkout page only depends on these types.
 */

export type OrderContact = {
  email: string;
  phone: string;
};

export type OrderAddress = {
  fullName: string;
  line1: string;
  line2?: string;
  city: string;
  region: string;
  postalCode: string;
  country: string;
};

export type OrderLine = {
  slug: string;
  name: string;
  colorId: string;
  size: string | null;
  quantity: number;
  /** Whole rupees, from the catalogue at the time of checkout. */
  unitPrice: number;
};

export type OrderDraft = {
  contact: OrderContact;
  address: OrderAddress;
  lines: OrderLine[];
  subtotal: number;
  currency: typeof CURRENCY;
};

export type OrderResult = {
  status: "demo";
  /** Labelled as a demo reference wherever it's shown. */
  reference: string;
};

/** What the bag holds, priced from the catalogue. */
export function buildOrderLines(lines: readonly CartLine[]): OrderLine[] {
  const result: OrderLine[] = [];
  for (const line of lines) {
    const product = getProduct(line.slug);
    if (!product) continue;
    result.push({
      slug: product.slug,
      name: product.name,
      colorId: line.colorId,
      size: line.size,
      quantity: line.quantity,
      unitPrice: product.price,
    });
  }
  return result;
}

/** Demo only: simulates the round trip and returns a demo reference. */
export async function submitOrder(draft: OrderDraft): Promise<OrderResult> {
  await new Promise((resolve) => setTimeout(resolve, 900));
  const stamp = (Date.now() + draft.lines.length).toString(36).slice(-6).toUpperCase();
  return { status: "demo", reference: `DEMO-${stamp}` };
}
