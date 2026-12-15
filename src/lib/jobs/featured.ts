/**
 * Companies most software engineers in India recognise by name, in the order
 * the home pages prefer them. Used only to order companies that already have
 * live, published openings; a company here with no opening is never shown.
 * Slugs are COMPANY_CATALOG slugs.
 */
export const FEATURED_COMPANY_SLUGS: readonly string[] = [
  'google', 'microsoft', 'amazon', 'apple', 'meta', 'netflix', 'nvidia', 'adobe', 'salesforce', 'atlassian', 'uber', 'linkedin',
  'flipkart', 'phonepe', 'razorpay', 'swiggy', 'zomato', 'meesho', 'cred', 'zerodha', 'groww', 'myntra', 'paytm', 'postman', 'browserstack', 'freshworks', 'zoho', 'dream11',
  'stripe', 'airbnb', 'databricks', 'snowflake', 'openai', 'anthropic', 'figma', 'notion', 'spotify', 'coinbase', 'cloudflare', 'datadog',
  'walmart-global-tech', 'paypal', 'intuit', 'oracle', 'cisco', 'servicenow', 'sap', 'qualcomm', 'intel', 'visa', 'mastercard', 'goldman-sachs-engineering', 'jpmorgan-technology', 'workday', 'nutanix', 'rubrik', 'autodesk', 'expedia-group', 'twilio', 'pinterest', 'reddit', 'dropbox',
]

const RANK = new Map(FEATURED_COMPANY_SLUGS.map((slug, i) => [slug, i]))

/** Lower is more recognisable; companies outside the list come after every listed one. */
export function featuredRank(company: { slug: string; catalogSlug?: string | null }): number {
  return RANK.get(company.catalogSlug ?? '') ?? RANK.get(company.slug) ?? Number.POSITIVE_INFINITY
}
