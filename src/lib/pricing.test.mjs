import { expect, test } from "bun:test";
import {
  WEBSITE_PACKAGE_AMOUNT_PAISE,
  WEBSITE_PACKAGE_PRICE_LABEL,
  WEBSITE_PACKAGE_PRICE_RUPEES,
} from "./pricing.ts";

test("website package price is ₹9,999 and converts to 999,900 paise", () => {
  expect(WEBSITE_PACKAGE_PRICE_RUPEES).toBe(9999);
  expect(WEBSITE_PACKAGE_AMOUNT_PAISE).toBe(999900);
  expect(WEBSITE_PACKAGE_PRICE_LABEL).toBe("₹9,999");
});