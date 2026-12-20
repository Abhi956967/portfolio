import type { FlowIconName } from '@/site/ui/icons'

import { featuredOnly, type Project } from './content'
import { getProjects } from './get-projects'
import { getAbout, getHome, getSettings } from './get-settings'
import { getSiteInfo } from './get-site-info'
import { getWriting } from './get-writing'
import { fileUrl, rowsOf } from './payload'

/** Everything Home shows, from the Home, About and site settings globals plus projects and writing. */
export async function getHomeData() {
  const [home, about, settings, info, projects, writing] = await Promise.all([
    getHome(),
    getAbout(),
    getSettings(),
    getSiteInfo(),
    getProjects(),
    getWriting(),
  ])
  const { hero, glance = {}, flow = {}, process = {}, evals = {} } = home
  return {
    hero: {
      eyebrow: hero.eyebrow,
      lines: hero.lines ?? [],
      lede: hero.lede,
      agentLabel: hero.agentLabel ?? '',
      call: rowsOf(hero.call),
      agentBadges: hero.agentBadges ?? [],
    },
    marquee: hero.marquee ?? [],
    glance: {
      name: info.name,
      photo: fileUrl(settings.photo),
      tagline: glance.tagline ?? '',
      years: glance.years ?? '',
      systemsLive: glance.systemsLive ?? '',
      contributions: glance.contributions ?? '',
      nowBuilding: glance.nowBuilding ?? '',
      company: glance.company ?? '',
    },
    demo: demoProject(projects, home.demo?.project),
    featured: featuredOnly(projects),
    flow: { steps: rowsOf(flow.steps) as FlowStep[], badges: flow.badges ?? [] },
    process: rowsOf(process.steps),
    evals: {
      score: evals.score ?? '',
      questions: evals.questions ?? 0,
      passRate: evals.passRate ?? 0,
      bars: rowsOf(evals.bars),
      // Studio counts questions from 1, the squares from 0.
      failed: new Set((evals.failed ?? []).map((n) => n - 1)),
    },
    skillGroups: info.resume.skillGroups,
    notes: writing.filter((item) => item.featured),
    about: {
      statement: about.statement,
      highlight: about.highlight,
      columns: rowsOf(about.columns),
      path: rowsOf(about.path),
    },
    contact: { replyTime: info.replyTime, openTo: info.openTo, links: info.links },
  }
}

export type HomeData = Awaited<ReturnType<typeof getHomeData>>
type FlowStep = { icon: FlowIconName; title: string; tag: string }

/** Home's featured demo: the chosen project, only while it is published and has a demo to show. */
function demoProject(projects: Project[], chosen: unknown) {
  const slug = typeof chosen === 'object' && chosen && 'slug' in chosen ? chosen.slug : null
  const project = projects.find((p) => p.slug === slug)
  return project?.demo ? { ...project, demo: project.demo } : null
}
