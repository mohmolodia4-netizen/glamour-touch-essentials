import assert from "node:assert/strict";
import { describe, test } from "node:test";

import { addToCartTrackingPayload, cartTrackingPayload } from "./cart-tracking";
import { trackPixel } from "./pixel";

describe("cart pixel payloads", () => {
  test("AddToCart uses the added product, quantity, and multiplied value", () => {
    assert.deepEqual(addToCartTrackingPayload("lady-charm", 2200, 2), {
      content_type: "product",
      content_ids: ["lady-charm"],
      contents: [{ id: "lady-charm", quantity: 2, item_price: 2200 }],
      value: 4400,
      currency: "DZD",
    });
  });

  test("cart events include every line, unique product ids, item count, and supplied total", () => {
    const items = [
      { product_id: "lady-charm", quantity: 2, price: 2200 },
      { product_id: "lady-charm", quantity: 1, price: 2200 },
      { product_id: "neverfull", quantity: 1, price: 3500 },
    ];
    assert.deepEqual(cartTrackingPayload(items, (item) => item.price, 8700), {
      content_type: "product",
      content_ids: ["lady-charm", "neverfull"],
      contents: [
        { id: "lady-charm", quantity: 2, item_price: 2200 },
        { id: "lady-charm", quantity: 1, item_price: 2200 },
        { id: "neverfull", quantity: 1, item_price: 3500 },
      ],
      num_items: 4,
      value: 8700,
      currency: "DZD",
    });
  });

  test("Meta Purchase forwards its order event ID without changing other event calls", () => {
    const calls: unknown[][] = [];
    const originalWindow = Object.getOwnPropertyDescriptor(globalThis, "window");
    Object.defineProperty(globalThis, "window", {
      configurable: true,
      value: { fbq: (...args: unknown[]) => calls.push(args) },
    });
    try {
      trackPixel("Purchase", { value: 8300, currency: "DZD" }, { eventID: "order-123" });
      trackPixel("ViewContent", { content_ids: ["lady-charm"] });
    } finally {
      if (originalWindow) Object.defineProperty(globalThis, "window", originalWindow);
      else Reflect.deleteProperty(globalThis, "window");
    }
    assert.deepEqual(calls, [
      ["track", "Purchase", { value: 8300, currency: "DZD" }, { eventID: "order-123" }],
      ["track", "ViewContent", { content_ids: ["lady-charm"] }],
    ]);
  });
});
