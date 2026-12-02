import { describe, test } from "node:test";
import assert from "node:assert/strict";
import { IMAGE_QUALITY, MAX_IMAGE_WIDTH, TARGET_IMAGE_BYTES, resizedDimensions } from "./image-compression";
import { imageSrcSet, withImageSources } from "./responsive-image";

describe("new image upload limits", () => {
  test("caps width at 1000px and preserves aspect ratio", () => {
    assert.equal(MAX_IMAGE_WIDTH, 1000);
    assert.deepEqual(resizedDimensions(4000, 5000), { width: 1000, height: 1250 });
    assert.deepEqual(resizedDimensions(200, 300), { width: 200, height: 300 });
  });
  test("targets under 100 KB starting at quality 75", () => {
    assert.equal(TARGET_IMAGE_BYTES, 100_000);
    assert.equal(IMAGE_QUALITY, 0.75);
  });
  test("responsive sources keep original URLs unchanged", () => {
    const url = "https://images.example.com/large.webp?token=example";
    assert.equal(imageSrcSet(url), undefined);
    assert.equal(imageSrcSet(withImageSources(url, [{ url, width: 1000 }])), `${url} 1000w`);
    assert.equal(imageSrcSet(withImageSources(url, [{ url: "https://other.example.com/file.webp", width: 320 }])), undefined);
  });
});