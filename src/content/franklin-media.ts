import type { FranklinMediaContent, LocaleCode } from './types'

/**
 * The Franklin Media page. The service list is a stub: the copy below is
 * placeholder until the real services are written up.
 */
export const franklinMedia: Record<LocaleCode, FranklinMediaContent> = {
  en: {
    meta: {
      title: 'Franklin Media — Marketing services for software teams',
      description:
        'Franklin Media builds marketing for software teams: positioning, campaigns, content and the engineering to make them work.',
      keywords: ['marketing services', 'product marketing', 'growth', 'Franklin Media'],
    },
    sections: [
      { id: 'services', title: 'Services', nav: true },
      { id: 'approach', title: 'Approach', nav: true },
      { id: 'contact', title: 'Contact', nav: true },
    ],
    hero: {
      kicker: 'Franklin Media',
      lead: 'Marketing services for<br>teams that <em>ship</em> software',
      para1: 'Positioning, campaigns, content and the engineering to make them work.',
      para2: 'Run by Daniel Franklin, on a 20+ year engineering foundation.',
    },
    services: {
      kicker: 'Services',
      heading: 'What Franklin<br>Media does',
      lead: 'Four service lines. The detail for each one lands as it is written up.',
      items: [
        {
          title: 'Product marketing',
          blurb: 'Positioning, messaging and launch plans for products that need to be understood, not just shipped.',
        },
        {
          title: 'Content and campaigns',
          blurb: 'Editorial, email and social campaigns that carry the message and produce the numbers.',
        },
        {
          title: 'Brand and web',
          blurb: 'Brand systems and marketing sites, built and shipped by the team that writes the copy.',
        },
        {
          title: 'Growth engineering',
          blurb: 'Measurement, automation and the plumbing that turns a campaign into a repeatable pipeline.',
        },
      ],
    },
    approach: {
      kicker: 'Approach',
      heading: 'How the work<br>gets done',
      steps: [
        {
          n: '01',
          title: 'Diagnose',
          body: 'The numbers first: who buys, what they believe today, and where the pipeline actually comes from.',
          tag: 'Research',
        },
        {
          n: '02',
          title: 'Design',
          body: 'The message, the offer and the plan that connects them, written down before anything is built.',
          tag: 'Strategy',
        },
        {
          n: '03',
          title: 'Deliver',
          body: 'Campaigns, content and the site, shipped and measured, with the next step already planned.',
          tag: 'Execution',
        },
      ],
    },
    contact: {
      kicker: 'Contact',
      heading: 'Let’s move the<br><span class="acid">numbers</span>',
      availability:
        'Franklin Media takes on a small number of engagements at a time. Based in Thailand (UTC+7), working with teams worldwide.',
    },
  },
  th: {
    meta: {
      title: 'Franklin Media — บริการการตลาดสำหรับทีมซอฟต์แวร์',
      description:
        'Franklin Media ดูแลการตลาดให้ทีมซอฟต์แวร์: การวางตำแหน่ง แคมเปญ คอนเทนต์ และงานวิศวกรรมที่ทำให้ทุกอย่างทำงานได้จริง',
      keywords: ['บริการการตลาด', 'การตลาดผลิตภัณฑ์', 'การเติบโต', 'Franklin Media'],
    },
    sections: [
      { id: 'services', title: 'บริการ', nav: true },
      { id: 'approach', title: 'วิธีทำงาน', nav: true },
      { id: 'contact', title: 'ติดต่อ', nav: true },
    ],
    hero: {
      kicker: 'Franklin Media',
      lead: 'บริการการตลาดสำหรับ<br>ทีมที่<em>ส่งมอบ</em>ซอฟต์แวร์',
      para1: 'การวางตำแหน่ง แคมเปญ คอนเทนต์ และงานวิศวกรรมที่ทำให้ทุกอย่างทำงานได้จริง',
      para2: 'ดำเนินการโดยดาเนียล แฟรงคลิน บนประสบการณ์วิศวกรรมกว่า 20 ปี',
    },
    services: {
      kicker: 'บริการ',
      heading: 'Franklin Media<br>ทำอะไร',
      lead: 'สี่กลุ่มบริการ รายละเอียดของแต่ละอย่างจะทยอยเติมเมื่อเขียนเสร็จ',
      items: [
        {
          title: 'การตลาดผลิตภัณฑ์',
          blurb: 'การวางตำแหน่ง การสื่อสาร และแผนเปิดตัว สำหรับผลิตภัณฑ์ที่ต้องถูกเข้าใจ ไม่ใช่แค่ถูกส่งมอบ',
        },
        {
          title: 'คอนเทนต์และแคมเปญ',
          blurb: 'งานบรรณาธิการ อีเมล และโซเชียล ที่ส่งข้อความไปให้ถึงและสร้างตัวเลขให้ได้',
        },
        {
          title: 'แบรนด์และเว็บไซต์',
          blurb: 'ระบบแบรนด์และเว็บไซต์การตลาด ที่สร้างและส่งมอบโดยทีมเดียวกับที่เขียนข้อความ',
        },
        {
          title: 'วิศวกรรมการเติบโต',
          blurb: 'การวัดผล ระบบอัตโนมัติ และกลไกที่เปลี่ยนแคมเปญให้เป็นช่องทางที่ทำซ้ำได้',
        },
      ],
    },
    approach: {
      kicker: 'วิธีทำงาน',
      heading: 'งานจะถูกทำ<br>อย่างไร',
      steps: [
        {
          n: '01',
          title: 'วิเคราะห์',
          body: 'เริ่มจากตัวเลข: ใครซื้อ พวกเขาเชื่ออะไรอยู่วันนี้ และลูกค้ามาจากไหนจริง ๆ',
          tag: 'การวิจัย',
        },
        {
          n: '02',
          title: 'วางแผน',
          body: 'ข้อความ ข้อเสนอ และแผนที่เชื่อมโยงทั้งสอง เขียนออกมาก่อนจะเริ่มสร้างอะไร',
          tag: 'กลยุทธ์',
        },
        {
          n: '03',
          title: 'ส่งมอบ',
          body: 'แคมเปญ คอนเทนต์ และเว็บไซต์ ส่งมอบและวัดผล พร้อมกำหนดขั้นตอนถัดไปไว้แล้ว',
          tag: 'การลงมือทำ',
        },
      ],
    },
    contact: {
      kicker: 'ติดต่อ',
      heading: 'มาทำให้<br><span class="acid">ตัวเลข</span>ขยับ',
      availability:
        'Franklin Media รับงานจำนวนจำกัดในแต่ละช่วง อยู่ที่ประเทศไทย (UTC+7) ทำงานกับทีมทั่วโลก',
    },
  },
}
