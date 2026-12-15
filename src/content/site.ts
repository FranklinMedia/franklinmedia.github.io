import type { LocaleCode } from './types'

export const site = {
  baseUrl: 'https://franklinmedia.io/',
  author: 'Daniel Franklin',
  email: 'hello@franklinmedia.io',
  github: 'https://github.com/d-franklin',
  githubLabel: 'github.com/d-franklin',
  themeColor: '#09090A',
  image: '/og.png',
  imageWidth: 1200,
  imageHeight: 630,
  ogDescription: {
    en: 'Production-grade AI systems — fine-tuning, agent harnesses, evaluation and observability — on a 20+ year C#, .NET and React foundation.',
    th: 'ระบบ AI ระดับโปรดักชัน — Fine-tuning, Agent Harness, การประเมินผล และ Observability — ด้วยประสบการณ์ C#, .NET และ React กว่า 20 ปี',
  } satisfies Record<LocaleCode, string>,
}
