import { DM_Sans, JetBrains_Mono, Marcellus } from 'next/font/google'

/*
 * Site fonts (docs/design.md, "Type"). next/font downloads them at build time and serves them from
 * our own domain, so visitors never call Google. Each font sets a CSS variable that
 * src/styles/globals.css turns into the font-serif, font-sans and font-mono classes.
 */
const serif = Marcellus({ weight: '400', subsets: ['latin'], variable: '--font-marcellus' })
const sans = DM_Sans({ weight: ['400', '500', '600'], subsets: ['latin'], variable: '--font-dm-sans' })
const mono = JetBrains_Mono({ weight: ['400', '500'], subsets: ['latin'], variable: '--font-jetbrains' })

export const fontVariables = [serif, sans, mono].map((font) => font.variable).join(' ')
