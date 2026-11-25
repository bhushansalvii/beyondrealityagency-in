// Single source of truth for the website package price (safe for browser and server).
export const WEBSITE_PACKAGE_PRICE_RUPEES = 1; // TEST PRICE. Change back to 9999 after testing.
export const WEBSITE_PACKAGE_AMOUNT_PAISE = WEBSITE_PACKAGE_PRICE_RUPEES * 100;
export const WEBSITE_PACKAGE_PRICE_LABEL = `₹${WEBSITE_PACKAGE_PRICE_RUPEES.toLocaleString("en-IN")}`;
