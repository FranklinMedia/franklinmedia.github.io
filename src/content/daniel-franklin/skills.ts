import type { LocaleCode, SkillContent } from '../types'

/** The skill inventory for the Daniel Franklin page, every language in one file. */
export const skills = {
  "en": {
    "groups": [
      {
        "id": "ai",
        "label": "AI Systems"
      },
      {
        "id": "backend",
        "label": "Backend"
      },
      {
        "id": "frontend",
        "label": "Frontend"
      },
      {
        "id": "data",
        "label": "Data & Messaging"
      },
      {
        "id": "infra",
        "label": "Infrastructure"
      }
    ],
    "skills": [
      {
        "title": "AI App Development",
        "group": "ai",
        "tag": "AI",
        "blurb": "Ship AI features as real applications, with the interfaces, auth and workflows around them."
      },
      {
        "title": "C#",
        "group": "backend",
        "tag": "Backend",
        "blurb": "Primary language for two decades of business systems, integrations and services."
      },
      {
        "title": "Docker / Podman",
        "group": "infra",
        "tag": "Infra",
        "blurb": "Containerised builds and deployments that run the same in dev and production."
      },
      {
        "title": "PostgreSQL",
        "group": "data",
        "tag": "Data",
        "blurb": "Postgres with row-level security, so multi-tenant data isolation is enforced by the database."
      },
      {
        "title": "TypeScript",
        "group": "frontend",
        "tag": "Frontend",
        "blurb": "Typed frontends that stay maintainable as the product surface grows."
      },
      {
        "title": ".NET Core",
        "group": "backend",
        "tag": "Backend",
        "blurb": "Modern cross-platform .NET for long-running services and APIs."
      },
      {
        "title": "AI Model Integration",
        "group": "ai",
        "tag": "AI",
        "blurb": "Wire models into existing products and backends, with retries, fallbacks and the observability production needs."
      },
      {
        "title": "Azure",
        "group": "infra",
        "tag": "Infra",
        "blurb": "App Service, Service Bus, Azure AD and distributed cache — including the debugging work that comes with them."
      },
      {
        "title": "MSSQL",
        "group": "data",
        "tag": "Data",
        "blurb": "SQL Server schema design, query tuning and reporting for established estates."
      },
      {
        "title": "React",
        "group": "frontend",
        "tag": "Frontend",
        "blurb": "Component architecture for dashboards and product interfaces in production use for years."
      },
      {
        "title": "AI Model Training",
        "group": "ai",
        "tag": "AI",
        "blurb": "Fine-tune models on specialised datasets to lift detection accuracy in domain-specific contexts."
      },
      {
        "title": "ASP.NET Web API",
        "group": "backend",
        "tag": "Backend",
        "blurb": "REST and service APIs built to be maintained after launch, not just delivered."
      },
      {
        "title": "CI/CD Pipelines",
        "group": "infra",
        "tag": "Infra",
        "blurb": "Build, test and release pipelines that make shipping a routine operation."
      },
      {
        "title": "Kafka",
        "group": "data",
        "tag": "Messaging",
        "blurb": "Event streaming for high-volume, replayable data flows."
      },
      {
        "title": "Tailwind CSS",
        "group": "frontend",
        "tag": "Frontend",
        "blurb": "Utility-first styling that keeps large UI surfaces consistent without a bespoke build."
      },
      {
        "title": "Agent Harnesses",
        "group": "ai",
        "tag": "AI",
        "blurb": "Pi, Microsoft Extensions AI and Microsoft Agent Framework — agents that take multi-step action, not just answer."
      },
      {
        "title": "ASP.NET Core",
        "group": "backend",
        "tag": "Backend",
        "blurb": "The current stack for everything new: hosting, middleware, DI and configuration done properly."
      },
      {
        "title": "RabbitMQ",
        "group": "data",
        "tag": "Messaging",
        "blurb": "Work queues and message routing between services."
      },
      {
        "title": "Tailwind UI",
        "group": "frontend",
        "tag": "Frontend",
        "blurb": "Production-ready Tailwind component patterns used as the base for product UI."
      },
      {
        "title": "Agent Governance",
        "group": "ai",
        "tag": "AI",
        "blurb": "Microsoft Agent Governance Toolkit for keeping agent permissions, behaviour and audit trails under control."
      },
      {
        "title": "ASP.NET Core Minimal APIs",
        "group": "backend",
        "tag": "Backend",
        "blurb": "Lean endpoints for services that do not need the full MVC ceremony."
      },
      {
        "title": "shadcn/ui",
        "group": "frontend",
        "tag": "Frontend",
        "blurb": "Headless, accessible components owned in your own codebase rather than a dependency."
      },
      {
        "title": "Evaluation & Observability",
        "group": "ai",
        "tag": "AI",
        "blurb": "Langfuse tracing and evals so model behaviour is measured in production instead of assumed."
      },
      {
        "title": "SignalR",
        "group": "backend",
        "tag": "Backend",
        "blurb": "Real-time push to browsers and clients over long-lived connections."
      }
    ]
  },
  "th": {
    "groups": [
      {
        "id": "ai",
        "label": "ระบบ AI"
      },
      {
        "id": "backend",
        "label": "แบ็กเอนด์"
      },
      {
        "id": "frontend",
        "label": "ฟรอนต์เอนด์"
      },
      {
        "id": "data",
        "label": "ข้อมูลและข้อความ"
      },
      {
        "id": "infra",
        "label": "โครงสร้างพื้นฐาน"
      }
    ],
    "skills": [
      {
        "title": "C#",
        "group": "backend",
        "tag": "แบ็กเอนด์",
        "blurb": "ภาษาหลักของงานระบบธุรกิจ การเชื่อมต่อ และเซอร์วิสสองทศวรรษ"
      },
      {
        "title": "Docker / Podman",
        "group": "infra",
        "tag": "โครงสร้างพื้นฐาน",
        "blurb": "บิลด์และการติดตั้งแบบคอนเทนเนอร์ที่ทำงานเหมือนกันทั้งใน dev และ production"
      },
      {
        "title": "PostgreSQL",
        "group": "data",
        "tag": "ข้อมูล",
        "blurb": "Postgres ที่มี row-level security ทำให้การแยกข้อมูลหลายผู้ใช้ถูกบังคับใช้ที่ระดับฐานข้อมูล"
      },
      {
        "title": "TypeScript",
        "group": "frontend",
        "tag": "ฟรอนต์เอนด์",
        "blurb": "ฟรอนต์เอนด์แบบมีชนิดข้อมูล ที่ยังดูแลง่ายเมื่อผลิตภัณฑ์เติบโตขึ้น"
      },
      {
        "title": "พัฒนาแอป AI",
        "group": "ai",
        "tag": "AI",
        "blurb": "ส่งมอบฟีเจอร์ AI เป็นแอปพลิเคชันจริง พร้อมอินเทอร์เฟซ ระบบยืนยันตัวตน และเวิร์กโฟลว์ที่เกี่ยวข้อง"
      },
      {
        "title": ".NET Core",
        "group": "backend",
        "tag": "แบ็กเอนด์",
        "blurb": ".NET สมัยใหม่ที่รันได้ทุกแพลตฟอร์ม สำหรับเซอร์วิสและ API ที่ทำงานต่อเนื่อง"
      },
      {
        "title": "Azure",
        "group": "infra",
        "tag": "โครงสร้างพื้นฐาน",
        "blurb": "App Service, Service Bus, Azure AD และแคชแบบกระจาย — รวมถึงงานดีบักที่ตามมาด้วย"
      },
      {
        "title": "MSSQL",
        "group": "data",
        "tag": "ข้อมูล",
        "blurb": "การออกแบบสคีมา ปรับจูนคิวรี และรายงานสำหรับระบบที่ใช้งานมานาน"
      },
      {
        "title": "React",
        "group": "frontend",
        "tag": "ฟรอนต์เอนด์",
        "blurb": "สถาปัตยกรรมคอมโพเนนต์สำหรับแดชบอร์ดและอินเทอร์เฟซผลิตภัณฑ์ที่ใช้งานจริงมาหลายปี"
      },
      {
        "title": "เชื่อมต่อโมเดล AI",
        "group": "ai",
        "tag": "AI",
        "blurb": "เชื่อมโมเดลเข้ากับผลิตภัณฑ์และแบ็กเอนด์ที่มีอยู่ พร้อมการลองซ้ำ ค่าสำรอง และความสามารถในการสังเกตที่งานโปรดักชันต้องการ"
      },
      {
        "title": "ASP.NET Web API",
        "group": "backend",
        "tag": "แบ็กเอนด์",
        "blurb": "REST และ service API ที่สร้างมาเพื่อให้ดูแลต่อได้หลังเปิดตัว ไม่ใช่แค่ส่งมอบ"
      },
      {
        "title": "Kafka",
        "group": "data",
        "tag": "ข้อความ",
        "blurb": "สตรีมข้อมูลเหตุการณ์สำหรับข้อมูลปริมาณมากที่ย้อนกลับได้"
      },
      {
        "title": "Tailwind CSS",
        "group": "frontend",
        "tag": "ฟรอนต์เอนด์",
        "blurb": "การจัดสไตล์แบบ utility-first ที่ทำให้อินเทอร์เฟซขนาดใหญ่คงความสม่ำเสมอโดยไม่ต้องตั้งบิลด์เฉพาะ"
      },
      {
        "title": "ไปป์ไลน์ CI/CD",
        "group": "infra",
        "tag": "โครงสร้างพื้นฐาน",
        "blurb": "ไปป์ไลน์บิลด์ เทสต์ และรีลีสที่ทำให้การส่งมอบงานเป็นเรื่องปกติ"
      },
      {
        "title": "ฝึกโมเดล AI",
        "group": "ai",
        "tag": "AI",
        "blurb": "Fine-tune โมเดลบนชุดข้อมูลเฉพาะทาง เพื่อเพิ่มความแม่นยำในการตรวจจับสำหรับบริบทเฉพาะ"
      },
      {
        "title": "Agent Harness",
        "group": "ai",
        "tag": "AI",
        "blurb": "Pi, Microsoft Extensions AI และ Microsoft Agent Framework — เอเจนต์ที่ลงมือทำหลายขั้นตอน ไม่ใช่แค่ตอบคำถาม"
      },
      {
        "title": "ASP.NET Core",
        "group": "backend",
        "tag": "แบ็กเอนด์",
        "blurb": "สแต็กปัจจุบันสำหรับทุกงานใหม่: โฮสติ้ง มิดเดิลแวร์ การฉีด dependency และค่าตั้งที่ทำถูกต้อง"
      },
      {
        "title": "RabbitMQ",
        "group": "data",
        "tag": "ข้อความ",
        "blurb": "คิวงานและการกำหนดเส้นทางข้อความระหว่างเซอร์วิส"
      },
      {
        "title": "Tailwind UI",
        "group": "frontend",
        "tag": "ฟรอนต์เอนด์",
        "blurb": "รูปแบบคอมโพเนนต์ Tailwind ที่พร้อมใช้งาน ใช้เป็นฐานของอินเทอร์เฟซผลิตภัณฑ์"
      },
      {
        "title": "ASP.NET Core Minimal APIs",
        "group": "backend",
        "tag": "แบ็กเอนด์",
        "blurb": "เอนด์พอยน์ต์แบบเรียบง่ายสำหรับเซอร์วิสที่ไม่ต้องใช้พิธีการ MVC ทั้งหมด"
      },
      {
        "title": "shadcn/ui",
        "group": "frontend",
        "tag": "ฟรอนต์เอนด์",
        "blurb": "คอมโพเนนต์แบบ headless ที่เข้าถึงได้ เป็นเจ้าของในโค้ดเบสของคุณเอง ไม่ใช่ dependency"
      },
      {
        "title": "การกำกับดูแลเอเจนต์",
        "group": "ai",
        "tag": "AI",
        "blurb": "Microsoft Agent Governance Toolkit สำหรับควบคุมสิทธิ์ พฤติกรรม และร่องรอยการตรวจสอบของเอเจนต์"
      },
      {
        "title": "SignalR",
        "group": "backend",
        "tag": "แบ็กเอนด์",
        "blurb": "การดันข้อมูลแบบเรียลไทม์ไปยังเบราว์เซอร์และไคลเอนต์ผ่านการเชื่อมต่อที่คงอยู่ยาวนาน"
      },
      {
        "title": "การประเมินผลและการสังเกต",
        "group": "ai",
        "tag": "AI",
        "blurb": "การติดตามและประเมินผลด้วย Langfuse เพื่อวัดพฤติกรรมของโมเดลในระบบจริง แทนที่จะเดา"
      }
    ]
  }
} as Record<LocaleCode, SkillContent>
