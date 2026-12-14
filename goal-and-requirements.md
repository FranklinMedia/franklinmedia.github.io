---
id: goal
type: goal-and-requirements
status: active
title: developer-skills-site — goal and requirements
---

# developer-skills-site — goal and requirements

## Goal

Present Daniel Franklin's capability as an AI engineer to prospective clients and recruiters
in one page, readable in under a minute, with no build pipeline and no runtime server.
Live at `https://franklinmedia.io`.

## Audiences

In priority order:

1. **Prospective client** — needs to see AI capability backed by production engineering
   credibility, and find a way to make contact fast.
2. **Recruiter / platform** — scans for concrete tools, platform depth and delivery track
   record.
3. **Peer engineer** — arrives from the GitHub link and checks the technical claims.

## Capabilities

One page containing:

- a hero with the name rendered as an interactive dot-matrix
- an about statement with summary stats
- a skill inventory filterable by category and free-text search
- selected engagements
- portfolio examples with video
- the working method
- a contact section with GitHub as the outbound route

The full page is readable and navigable with the library scripts blocked and with reduced
motion requested. How each capability is built is specified in `architecture`.

The page is published in English and Thai. A visitor lands on the language their browser
asked for: the site root reads the browser's languages and sends them to the English or
the Thai page, and both pages carry a switcher to the other. Both languages carry the
full page, not a partial translation.

## Non-goals

No blog, no CMS, no analytics, no contact form, no CV download, no second page, no build
tooling, no framework runtime. GitHub is the single outbound contact route.
