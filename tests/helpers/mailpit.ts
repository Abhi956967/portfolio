/** Reads the local Mailpit inbox (docker compose `mail`, and a CI service). */
const MAILPIT = 'http://127.0.0.1:8025/api/v1'

export type Mail = { id: string; to: string[]; replyTo: string[]; subject: string; text: string }
// Mailpit sends null, not [], for an empty list.
type Addresses = { Address: string }[] | null
type Summary = { ID: string; To: Addresses; ReplyTo: Addresses; Subject: string }

const addressesOf = (list: Addresses) => (list ?? []).map((a) => a.Address)

/** Every email sent to this address, newest first, with its plain text. */
export async function mailTo(address: string): Promise<Mail[]> {
  const query = encodeURIComponent(`to:"${address}"`)
  const response = await fetch(`${MAILPIT}/search?query=${query}`)
  const { messages } = (await response.json()) as { messages: Summary[] | null }
  return Promise.all(
    (messages ?? []).map(async (m) => {
      const { Text } = (await (await fetch(`${MAILPIT}/message/${m.ID}`)).json()) as { Text: string }
      return {
        id: m.ID,
        to: addressesOf(m.To),
        replyTo: addressesOf(m.ReplyTo),
        subject: m.Subject,
        text: Text,
      }
    }),
  )
}
