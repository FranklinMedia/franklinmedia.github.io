---
title: "Process"
kicker: "How I work"
steps:
  - n: "01"
    title: "Orchestrate"
    body: "Agent harnesses and frameworks — Pi, Microsoft Extensions AI, Microsoft Agent Framework, Agent Governance Toolkit — used to drive intelligent behaviour rather than one-shot prompts. Governance and audit trails come with the harness, not after it."
    tag: "Pi · Extensions AI · Agent Framework"
  - n: "02"
    title: "Observe"
    body: "Langfuse tracing and evaluation in the loop, so model behaviour is measured in production rather than assumed from a notebook. Every deployment ships with the instrumentation that makes regressions visible."
    tag: "Langfuse · Evaluations"
  - n: "03"
    title: "Ship"
    body: "Secure APIs, containerised builds and pipelines that make release a routine operation. The AI component is a first-class production citizen: versioned, monitored and maintainable long after launch."
    tag: "Docker · CI/CD · PostgreSQL RLS"
manifesto: "Where most AI work treats the model as the product, I treat it as <em>a component.</em>"
manifesto_body: "Fine-tuning a model for a specialised detection task, or standing up an agent platform, only matters if it survives contact with real traffic. That is where the engineering effort goes: secure APIs, deployable artefacts, and the discipline to keep them running."
build:
  render: never
---
