/** Limits shared by the form (browser) and the API (server). docs/tech.md, "Rate limits and security". */
export const contactRules = {
  nameMax: 100,
  emailMax: 254,
  messageMax: 4000,
} as const
