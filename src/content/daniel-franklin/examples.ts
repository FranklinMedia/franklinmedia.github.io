import type { Example, LocaleCode } from '../types'

/** Portfolio examples for the Daniel Franklin page, every language in one file. */
export const examples = {
  "en": [
    {
      "title": "Placeholder clip",
      "blurb": "Replace this entry with a real project clip. One file per example, the video and poster paths are read from the front matter.",
      "video": "/jaws.mp4",
      "poster": "/jaws.jpg",
      "aspect": "9:16"
    },
    {
      "title": "Placeholder clip 2",
      "blurb": "Replace this entry with a real project clip. One file per example, the video and poster paths are read from the front matter.",
      "video": "/jaws.mp4",
      "poster": "/jaws.jpg",
      "aspect": "4:3"
    }
  ],
  "th": [
    {
      "title": "คลิปตัวอย่าง",
      "blurb": "แทนที่รายการนี้ด้วยคลิปงานจริง หนึ่งไฟล์ต่อหนึ่งตัวอย่าง โดยอ่านพาธของวิดีโอและภาพปกจาก front matter",
      "video": "/jaws.mp4",
      "poster": "/jaws.jpg",
      "aspect": "9:16"
    },
    {
      "title": "คลิปตัวอย่าง 2",
      "blurb": "แทนที่รายการนี้ด้วยคลิปงานจริง หนึ่งไฟล์ต่อหนึ่งตัวอย่าง โดยอ่านพาธของวิดีโอและภาพปกจาก front matter",
      "video": "/jaws.mp4",
      "poster": "/jaws.jpg",
      "aspect": "4:3"
    }
  ]
} as Record<LocaleCode, Example[]>
