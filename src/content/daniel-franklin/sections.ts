import type { LocaleCode, PageSections } from '../types'

/** Section copy for the Daniel Franklin page, every language in one file. */
export const sections = {
  "en": {
    "meta": {
      "title": "Daniel Franklin — AI Systems & Full-Stack Engineer",
      "description": "Daniel Franklin designs, trains, and deploys production-grade AI systems on a 20+ year C#, .NET and React foundation.",
      "keywords": [
        "AI engineer",
        "AI systems",
        "model integration",
        "model training",
        "C#",
        ".NET",
        "React",
        "agent harnesses",
        "Langfuse"
      ]
    },
    "sections": [
      {
        "id": "about",
        "title": "About",
        "nav": false
      },
      {
        "id": "skills",
        "title": "Skills",
        "nav": true
      },
      {
        "id": "work",
        "title": "Work",
        "nav": true
      },
      {
        "id": "examples",
        "title": "Examples",
        "nav": true
      },
      {
        "id": "process",
        "title": "Process",
        "nav": true
      },
      {
        "id": "contact",
        "title": "Contact",
        "nav": true
      }
    ],
    "hero": {
      "lead": "An AI engineer who <em>ships</em><br>what he builds",
      "para1": "AI app development, model integration and model training on specialised datasets — with the observability and reliability production requires.",
      "para2": "Based in Thailand, UTC+7. 20+ years of full-stack engineering in C#, .NET and React.",
      "scroll": "Scroll"
    },
    "about": {
      "kicker": "About",
      "statement": "My work sits where AI capability meets production engineering. A model that works in a notebook is not a system. Making it observable, deployable and maintainable is where the craft lives.",
      "chips": [
        "AI App Development",
        "AI Model Integration",
        "AI Model Training",
        "C#",
        ".NET Core",
        "ASP.NET Core",
        "SignalR",
        "TypeScript",
        "React",
        "Tailwind CSS",
        "shadcn/ui",
        "MSSQL",
        "PostgreSQL",
        "Docker / Podman",
        "Kafka / RabbitMQ"
      ],
      "paragraphs": [
        "I design, train and deploy production-grade AI systems: fine-tuning detection accuracy in domain-specific contexts, and wiring models into real applications with the observability and reliability that production demands.",
        "Underneath every one of those systems is 20+ years of full-stack engineering — C#, .NET Core, ASP.NET Core, SignalR, TypeScript, React, Tailwind, PostgreSQL with row-level security and MSSQL. A seven-year SQL Server, .NET and React engagement where the client called the work \"incredible\" and recommended further hires."
      ]
    },
    "skills": {
      "kicker": "Skills",
      "heading": "The full<br>toolkit"
    },
    "work": {
      "kicker": "Selected engagements",
      "heading": "Work that<br>stayed shipped"
    },
    "examples": {
      "kicker": "Examples",
      "heading": "Portfolio Examples"
    },
    "process": {
      "kicker": "How I work",
      "manifesto": "Where most AI work treats the model as the product, I treat it as <em>a component.</em>",
      "manifesto_body": "Fine-tuning a model for a specialised detection task, or standing up an agent platform, only matters if it survives contact with real traffic. That is where the engineering effort goes: secure APIs, deployable artefacts, and the discipline to keep them running.",
      "steps": [
        {
          "n": "01",
          "title": "Orchestrate",
          "body": "Agent harnesses and frameworks — Pi, Microsoft Extensions AI, Microsoft Agent Framework, Agent Governance Toolkit — used to drive intelligent behaviour rather than one-shot prompts. Governance and audit trails come with the harness, not after it.",
          "tag": "Pi · Extensions AI · Agent Framework"
        },
        {
          "n": "02",
          "title": "Observe",
          "body": "Langfuse tracing and evaluation in the loop, so model behaviour is measured in production rather than assumed from a notebook. Every deployment ships with the instrumentation that makes regressions visible.",
          "tag": "Langfuse · Evaluations"
        },
        {
          "n": "03",
          "title": "Ship",
          "body": "Secure APIs, containerised builds and pipelines that make release a routine operation. The AI component is a first-class production citizen: versioned, monitored and maintainable long after launch.",
          "tag": "Docker · CI/CD · PostgreSQL RLS"
        }
      ]
    },
    "contact": {
      "kicker": "Contact",
      "heading": "<span class=\"ln\">Let's build</span><br><span class=\"ln\">something <span class=\"acid\">solid</span></span>",
      "availability": "Available for AI app development, model integration, model training, and long-term full-stack engagements. Based in Thailand (UTC+7), working worldwide and comfortable across US and European time zones."
    }
  },
  "th": {
    "meta": {
      "title": "ดาเนียล แฟรงคลิน — วิศวกรรม AI และ Full-Stack",
      "description": "ดาเนียล แฟรงคลิน ออกแบบ ฝึก และใช้งานระบบ AI ระดับโปรดักชัน ด้วยประสบการณ์ C#, .NET และ React กว่า 20 ปี",
      "keywords": [
        "วิศวกรรม AI",
        "ระบบ AI",
        "การเชื่อมต่อโมเดล",
        "การฝึกโมเดล",
        "C#",
        ".NET",
        "React"
      ]
    },
    "sections": [
      {
        "id": "about",
        "title": "เกี่ยวกับผม",
        "nav": false
      },
      {
        "id": "skills",
        "title": "ทักษะ",
        "nav": true
      },
      {
        "id": "work",
        "title": "ผลงาน",
        "nav": true
      },
      {
        "id": "examples",
        "title": "ตัวอย่าง",
        "nav": true
      },
      {
        "id": "process",
        "title": "วิธีทำงาน",
        "nav": true
      },
      {
        "id": "contact",
        "title": "ติดต่อ",
        "nav": true
      }
    ],
    "hero": {
      "lead": "วิศวกรรม AI ที่<em>ส่งมอบ</em><br>งานที่สร้าง",
      "para1": "พัฒนาแอปพลิเคชัน AI เชื่อมต่อโมเดล และฝึกโมเดลบนชุดข้อมูลเฉพาะทาง พร้อมความสามารถในการสังเกตและความน่าเชื่อถือที่งานโปรดักชันต้องการ",
      "para2": "อยู่ที่ประเทศไทย (UTC+7) ประสบการณ์ด้าน Full-Stack มากกว่า 20 ปี ด้วย C#, .NET และ React",
      "scroll": "เลื่อนลง"
    },
    "about": {
      "kicker": "เกี่ยวกับผม",
      "statement": "งานของผมอยู่ตรงกลางระหว่างความสามารถของ AI กับวิศวกรรมที่ใช้งานได้จริง โมเดลที่ดีแค่ในโน้ตบุ๊กไม่นับเป็นระบบ การทำให้มันสังเกตได้ ติดตั้งได้ และดูแลต่อไปได้ นั่นคือหัวใจของงาน",
      "chips": [
        "พัฒนาแอป AI",
        "เชื่อมต่อโมเดล AI",
        "ฝึกโมเดล AI",
        "C#",
        ".NET Core",
        "ASP.NET Core",
        "SignalR",
        "TypeScript",
        "React",
        "Tailwind CSS",
        "shadcn/ui",
        "MSSQL",
        "PostgreSQL",
        "Docker / Podman",
        "Kafka / RabbitMQ"
      ],
      "paragraphs": [
        "ผมออกแบบ ฝึก และใช้งานระบบ AI ระดับโปรดักชัน: Fine-tune ให้ตรวจจับแม่นยำขึ้นในบริบทเฉพาะทาง และเชื่อมต่อโมเดลเข้ากับแอปพลิเคชันจริง พร้อมความสามารถในการสังเกตและความน่าเชื่อถือที่งานโปรดักชันต้องการ",
        "ใต้ผิวของทุกระบบเหล่านั้นคือประสบการณ์ Full-Stack มากกว่า 20 ปี — C#, .NET Core, ASP.NET Core, SignalR, TypeScript, React, Tailwind, PostgreSQL ที่มี row-level security และ MSSQL งานสัญญาหนึ่งในเจ็ดปีที่ใช้ SQL Server, .NET และ React โดยลูกค้าเรียกว่างาน \"น่าทึ่ง\" และแนะนำให้จ้างเพิ่ม"
      ]
    },
    "skills": {
      "kicker": "ทักษะ",
      "heading": "เครื่องมือ<br>ครบวงการ"
    },
    "work": {
      "kicker": "ผลงานที่คัดเลือกมา",
      "heading": "งานที่<br>ส่งมอบแล้วยังอยู่"
    },
    "examples": {
      "kicker": "ตัวอย่าง",
      "heading": "ตัวอย่างผลงาน"
    },
    "process": {
      "kicker": "วิธีทำงานของผม",
      "manifesto": "งาน AI ส่วนใหญ่มองโมเดลเป็นตัวสินค้า ผมมองมันเป็น<em>ส่วนประกอบ</em>",
      "manifesto_body": "การ Fine-tune โมเดลเพื่องานตรวจจับเฉพาะทาง หรือการตั้งแพลตฟอร์มเอเจนต์ จะมีความหมายก็ต่อเมื่อมันเอาชีวิตจริงมาเจอด้วย ความพยายามทางวิศวกรรมจึงอยู่ที่นั่น: API ที่ปลอดภัย อาร์ทิแฟกต์ที่ติดตั้งได้ และวินัยในการรักษามันให้ทำงานต่อ",
      "steps": [
        {
          "n": "01",
          "title": "วางระบบ",
          "body": "Agent Harness และเฟรมเวิร์กต่าง ๆ — Pi, Microsoft Extensions AI, Microsoft Agent Framework, Agent Governance Toolkit — ถูกใช้เพื่อขับเคลื่อนพฤติกรรมอัจฉริญ ไม่ใช่แค่คำสั่งครั้งเดียว การกำกับดูแลและร่องรอยการตรวจสอบมาพร้อมตัวเครื่องมือ ไม่ใช่ค่อยมาเพิ่มทีหลัง",
          "tag": "Pi · Extensions AI · Agent Framework"
        },
        {
          "n": "02",
          "title": "สังเกต",
          "body": "การติดตามและประเมินผลด้วย Langfuse อยู่ในลูปตลอดเวลา เพื่อให้พฤติกรรมของโมเดลถูกวัดในระบบจริง ไม่ใช่เดาจากโน้ตบุ๊ก ทุกการติดตั้งมาพร้อมเครื่องมือวัดผลที่ทำให้เห็นการถดถอยได้",
          "tag": "Langfuse · Evaluations"
        },
        {
          "n": "03",
          "title": "ส่งมอบ",
          "body": "API ที่ปลอดภัย บิลด์แบบคอนเทนเนอร์ และไปป์ไลน์ที่ทำให้การปล่อยเวอร์ชันเป็นเรื่องปกติ ส่วน AI เป็นพลเมืองกับระบบโปรดักชันอย่างเต็มตัว: มีเวอร์ชัน มีการมอนิเตอร์ และดูแลต่อได้นานหลังเปิดตัว",
          "tag": "Docker · CI/CD · PostgreSQL RLS"
        }
      ]
    },
    "contact": {
      "kicker": "ติดต่อ",
      "heading": "<span class=\"ln\">มาสร้าง</span><br><span class=\"ln\">สิ่งที่ <span class=\"acid\">มั่นคง</span></span>",
      "availability": "รับงานพัฒนาแอป AI การเชื่อมต่อโมเดล การฝึกโมเดล และงาน Full-Stack ระยะยาว อยู่ที่ประเทศไทย (UTC+7) ทำงานกับลูกค้าทั่วโลกและคุ้นเคยกับเวลาทำงานในสหรัฐฯ และยุโรป"
    }
  }
} as Record<LocaleCode, PageSections>
