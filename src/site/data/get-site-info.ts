import { cache } from 'react'

import { fileUrl } from './payload'
import { getResume, getSettings } from './get-settings'

export type SkillGroup = { title: string; items: string[] }
export type ResumeData = {
  summary: string
  experience: { role: string; org: string; period: string; points: string[] }[]
  education: { title: string; org: string; period: string }[]
  skillGroups: SkillGroup[]
}

/** What the header, footer, quick menu, WhatsApp button and resume need on every page. */
export type SiteInfo = {
  name: string
  role: string
  summary: string
  /** The header badge, or null when not open to work. */
  status: string | null
  /** Contact addresses; '#' until the address is filled in Studio. */
  links: { email: string; linkedIn: string; gitHub: string; whatsApp: string }
  /** The wa.me link, or null while there is no number (the WhatsApp button then opens only its panel). */
  whatsAppLink: string | null
  whatsAppMessage: string
  resumePdf: string | null
  replyTime: string | null
  openTo: string | null
  resume: ResumeData
}

/** A wa.me link that opens WhatsApp with the message ready, or null while there is no number. */
const whatsAppLink = (number: string | null | undefined, message: string) =>
  number ? `https://wa.me/${number}?text=${encodeURIComponent(message)}` : null

/** Site settings and the resume from Studio, shaped for the shared parts of every page. */
export const getSiteInfo = cache(async (): Promise<SiteInfo> => {
  const [settings, resume] = await Promise.all([getSettings(), getResume()])
  const message = settings.whatsAppMessage ?? ''
  const whatsApp = whatsAppLink(settings.whatsAppNumber, message)
  const skillGroups = (settings.skillGroups ?? []).map(({ title, items }) => ({ title, items: items ?? [] }))
  return {
    name: settings.name,
    role: settings.role,
    summary: settings.summary,
    status: settings.openToWork ? (settings.statusText ?? null) : null,
    links: {
      email: settings.email ? `mailto:${settings.email}` : '#',
      linkedIn: settings.linkedIn || '#',
      gitHub: settings.gitHub || '#',
      whatsApp: whatsApp ?? '#',
    },
    whatsAppLink: whatsApp,
    whatsAppMessage: message,
    resumePdf: fileUrl(settings.resumePdf),
    replyTime: settings.replyTime ?? null,
    openTo: settings.openTo ?? null,
    resume: {
      summary: resume.summary,
      experience: (resume.experience ?? []).map(({ role, org, period, points }) => ({
        role,
        org,
        period,
        points: (points ?? []).map(({ text }) => text),
      })),
      education: (resume.education ?? []).map(({ title, org, period }) => ({ title, org, period })),
      skillGroups,
    },
  }
})
