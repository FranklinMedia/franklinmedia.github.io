import type { Engagement, LocaleCode } from '../types'

/** Selected engagements for the Daniel Franklin page, every language in one file. */
export const engagements = {
  "en": [
    {
      "title": "SQL Server, .NET & React",
      "type": "Full Stack",
      "period": "Mar 2019 – Feb 2026",
      "description": "Seven-year continuous engagement across SQL Server, .NET and React. Closed at 5.0 with the client calling the work \"incredible\" and recommending further hires.",
      "tags": [
        "SQL Server",
        ".NET",
        "React"
      ]
    },
    {
      "title": "Model integration & training",
      "type": "AI Systems",
      "period": "Current",
      "description": "AI app development, model integration and model training on specialised datasets — from fine-tuning detection accuracy in domain-specific contexts to wiring models into live applications with production observability.",
      "tags": [
        "Langfuse",
        "Python",
        "Docker"
      ]
    },
    {
      "title": "Service Bus, cache, SignalR",
      "type": "Azure",
      "period": "Dec 2013 – Sep 2014",
      "description": "Debugging and fixing distributed systems across messaging, caching and real-time layers. 5.0 rating with a return hire.",
      "tags": [
        "Azure",
        "SignalR",
        "Service Bus"
      ]
    },
    {
      "title": "Premium identity platform",
      "type": "Azure AD",
      "period": "May 2015 – Jan 2016",
      "description": "Azure Active Directory Premium work. 5.0 rating with the note: \"Great to work with. I will hire him for additional projects.\"",
      "tags": [
        "Azure AD",
        "MSSQL",
        ".NET"
      ]
    },
    {
      "title": "Two ASP.NET sites, zero downtime",
      "type": "Migration",
      "period": "Mar 2017 – Mar 2018",
      "description": "Full transfer of two production websites and all their sub-domains to a new server with zero interruption to live services.",
      "tags": [
        "ASP.NET",
        "IIS",
        "SQL Server"
      ]
    },
    {
      "title": "Backend and frontend developer",
      "type": "Lead",
      "period": "Jun 2015 – Feb 2017",
      "description": "Ongoing .NET eCommerce development and backend/frontend leadership alongside continuous support for a web business.",
      "tags": [
        "ASP.NET",
        "React",
        "Kafka"
      ]
    }
  ],
  "th": [
    {
      "title": "SQL Server, .NET และ React",
      "type": "Full Stack",
      "period": "มี.ค. 2019 – ก.พ. 2026",
      "description": "งานต่อเนื่องเจ็ดปี ครอบคลุม SQL Server, .NET และ React ปิดท้ายที่ 5.0 โดยลูกค้าเรียกว่างาน \"น่าทึ่ง\" และแนะนำให้จ้างเพิ่ม",
      "tags": [
        "SQL Server",
        ".NET",
        "React"
      ]
    },
    {
      "title": "การเชื่อมต่อและฝึกโมเดล",
      "type": "ระบบ AI",
      "period": "ปัจจุบัน",
      "description": "พัฒนาแอป AI การเชื่อมต่อโมเดล และการฝึกโมเดลบนชุดข้อมูลเฉพาะทาง — ตั้งแต่การ Fine-tune ให้ตรวจจับแม่นยำขึ้นในบริบทเฉพาะทาง ไปจนถึงการเชื่อมโมเดลเข้ากับแอปที่ใช้งานจริง พร้อมความสามารถในการสังเกตระดับโปรดักชัน",
      "tags": [
        "Langfuse",
        "Python",
        "Docker"
      ]
    },
    {
      "title": "Service Bus, แคช และ SignalR",
      "type": "Azure",
      "period": "ธ.ค. 2013 – ก.ย. 2014",
      "description": "ดีบักและแก้ปัญหาระบบกระจายข้ามชั้นข้อความ แคช และเรียลไทม์ คะแนน 5.0 พร้อมการจ้างงานต่อ",
      "tags": [
        "Azure",
        "SignalR",
        "Service Bus"
      ]
    },
    {
      "title": "แพลตฟอร์มยืนยันตัวตนระดับพรีเมียม",
      "type": "Azure AD",
      "period": "พ.ค. 2015 – ม.ค. 2016",
      "description": "งาน Azure Active Directory Premium คะแนน 5.0 พร้อมความคิดเห็นว่า \"ดีที่ได้ทำงานด้วย จะจ้างเพิ่มสำหรับโปรเจกต์อื่น\"",
      "tags": [
        "Azure AD",
        "MSSQL",
        ".NET"
      ]
    },
    {
      "title": "สองเว็บไซต์ ASP.NET โดยไม่มีการหยุดใช้งาน",
      "type": "Migration",
      "period": "มี.ค. 2017 – มี.ค. 2018",
      "description": "ย้ายเว็บไซต์ production สองเว็บและโดเมนย่อยทั้งหมดไปยังเซิร์ฟเวอร์ใหม่ โดยบริการที่ใช้งานอยู่ไม่มีการหยุดสักครู่",
      "tags": [
        "ASP.NET",
        "IIS",
        "SQL Server"
      ]
    },
    {
      "title": "นักพัฒนาแบ็กเอนด์และฟรอนต์เอนด์",
      "type": "Lead",
      "period": "มิ.ย. 2015 – ก.พ. 2017",
      "description": "พัฒนาและดูแลงาน eCommerce ด้วย .NET ต่อเนื่อง พร้อมการสนับสนุนธุรกิจเว็บอย่างต่อเนื่อง",
      "tags": [
        "ASP.NET",
        "React",
        "Kafka"
      ]
    }
  ]
} as Record<LocaleCode, Engagement[]>
