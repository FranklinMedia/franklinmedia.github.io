---
id: goal
type: goal-and-requirements
status: active
title: developer-skills-site — goal and requirements
---

# developer-skills-site — goal and requirements

## Goal

Present Daniel Franklin's capability as an AI engineer, and the company behind it, to
prospective clients and recruiters in one page each, readable in under a minute, with no
runtime server. Live at `https://franklinmedia.io`.

## Audiences

In priority order:

1. **Prospective client** — needs to see capability backed by production engineering
   credibility, and find a way to make contact fast.
2. **Recruiter / platform** — scans for concrete tools, platform depth and delivery track
   record.
3. **Peer engineer** — arrives from the GitHub link and checks the technical claims.

## Pages

Two pages, each published in English and Thai:

1. **Franklin Media** — the default page. Outlines the marketing services Franklin Media
   offers. The service copy is placeholder: the service list and the detail for each
   service are written up separately.
2. **Daniel Franklin** — the personal portfolio, with a hero, an about statement, a
   skill inventory filterable by category and free-text search, selected engagements,
   the working method and a contact section.

The Franklin Media page contains:

- a hero with the lead and the two opening paragraphs
- a services grid
- the working method
- a contact section with GitHub as the outbound route

The Daniel Franklin page contains:

- a hero with the name rendered as an interactive dot-matrix
- an about statement
- a skill inventory filterable by category and free-text search
- selected engagements
- the working method
- a contact section with GitHub as the outbound route

How each capability is built is specified in `architecture`.

The pages are published in English and Thai. A visitor lands on the language their browser
asked for: the site root reads the browser's languages and sends them to the English or
the Thai page, and both pages carry a switcher to the other. Both languages carry the
full page, not a partial translation. More languages are expected: the locale list is
data, so a language is an entry plus its strings.

## Non-goals

No blog, no CMS, no analytics, no contact form, no CV download, no third page, no
request-time server, no video hosting or transcoding pipeline. GitHub is the single
outbound contact route.
