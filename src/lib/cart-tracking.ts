export function addToCartTrackingPayload(productId: string, itemPrice: number, quantity: number) {
  return {
    content_type: "product",
    content_ids: [productId],
    contents: [{ id: productId, quantity, item_price: itemPrice }],
    value: itemPrice * quantity,
    currency: "DZD",
  };
}

export function cartTrackingPayload<T extends { product_id: string; quantity: number }>(
  items: readonly T[],
  unitPrice: (item: T) => number,
  value: number,
) {
  return {
    content_type: "product",
    content_ids: Array.from(new Set(items.map((item) => item.product_id))),
    contents: items.map((item) => ({
      id: item.product_id,
      quantity: item.quantity,
      item_price: unitPrice(item),
    })),
    num_items: items.reduce((sum, item) => sum + item.quantity, 0),
    value,
    currency: "DZD",
  };
}
