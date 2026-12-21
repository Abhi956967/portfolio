import { longDate } from '@/lib/dates'
import { PageHero } from '@/site/ui/PageHero'
import { type ArticleBlock, ArticleBlockView } from '@/site/writing/ArticleBlockView'

const UPDATED = '2026-12-20'

/** Plain words on what the site collects. Keep it true to docs/tech.md when the contact form or hosting changes. */
const policy: ArticleBlock[] = [
  { type: 'h2', id: 'short', text: 'In short' },
  {
    type: 'p',
    text: 'This site has no ads, no tracking and no cookies for visitors. It collects only what you choose to send me.',
  },
  { type: 'h2', id: 'messages', text: 'Messages you send' },
  {
    type: 'p',
    text: 'When you use the contact form, your name, email and message are stored so I can reply, and an email service sends me the message and you a short note that it arrived (the note does not repeat what you wrote). I use them only to answer you, and I never sell or share them.',
  },
  {
    type: 'p',
    text: 'To stop spam, the form uses Cloudflare Turnstile, which checks that a person is sending it. It loads only when you open the form. Ask me any time and I will delete your message.',
  },
  { type: 'h2', id: 'links', text: 'WhatsApp, email and LinkedIn' },
  {
    type: 'p',
    text: "These links open the app or site you pick. What you send there follows that service's own privacy policy.",
  },
  { type: 'h2', id: 'theme', text: 'Your light or dark choice' },
  { type: 'p', text: 'Your browser remembers the theme you pick. That choice never leaves your device.' },
  { type: 'h2', id: 'logs', text: 'Server logs' },
  {
    type: 'p',
    text: 'The hosting service keeps short technical logs, such as IP addresses and the pages asked for, to keep the site safe and working.',
  },
  { type: 'h2', id: 'questions', text: 'Questions' },
  { type: 'p', text: 'Write to me through the contact form or the email address on this site.' },
]

/** /privacy: a short, honest privacy note in the article's text style. */
export function PrivacyPage() {
  return (
    <>
      <PageHero
        crumb="Privacy"
        title="Privacy"
        lede={`What this site collects and why. Updated ${longDate(UPDATED)}.`}
      />
      <div className="wrap pt-4">
        <div className="flex max-w-[680px] flex-col gap-3.5 text-[17px] leading-[1.75]">
          {policy.map((block, i) => (
            <ArticleBlockView key={i} block={block} />
          ))}
        </div>
      </div>
    </>
  )
}
