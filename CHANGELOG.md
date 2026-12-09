# Changelog

Changes to the Promptotyping templates, convention, knowledge base and site, per release. Versions follow the numbering in `CITATION.cff`. The skill has its own changelog in the repository `promptotyping-skill`.

## Unreleased

- The schema version of a knowledge base stands once, in the frontmatter of `knowledge/INDEX.md`, and the other documents inherit it without a `version:` field of their own. A repository with a declared rule of its own keeps it until a targeted migration. The convention (0.6) and the index template (0.6) state the rule, and the frontmatter examples of the other templates no longer carry `version:`.

- The case study VetMedAI Wissensbilanz is withdrawn with its row on the page, because its repository and live page are being deleted.
- The knowledge base keeps acceptance apart from scholarly validation, lets a validated deterministic rule confirm beside a person, counts the agent instructions among the knowledge documents and describes Distillation as modelling, as the paper does. The terms gain entries for acceptance, the three kinds of engineering, the statuses and the validated deterministic rule.
- The definition of Promptotyping and the passages on the Promptotype, the knowledge documents and the three kinds of checking stand in the repository's own words, so that no passage of eight words is shared with the manuscript of the paper. The terms are unchanged.
- The figure of the practice is two figures. The first reads from the research data and their contexts through the four forms of work to the Promptotype, shown as one box of prototype, project knowledge base and research data. The second opens a Promptotype with CorrespExplorer as the example and shows the documents of its knowledge base. In the first, Preparation stands where the material enters, with one sign for the data and one for their contexts, Distillation maintains the knowledge base, and Knowledge Engineering, Context Engineering and Agentic Engineering stand at their places. Both roles are shown, and one typeface renders the same everywhere. The second shows four views of the example, map, timeline, network and topics.
- The second figure shows that the project knowledge base contextualises the research data and takes up the findings drawn from them. Under it the page links the running example, CorrespExplorer, with its knowledge base, its research data and its description. The templates stand under the three types of knowledge document, and each use case names the prototype, the project knowledge base and the research data of its Promptotype.
- Where a project tracks its work in issues, a point under `## Open` of the journal is mostly a pointer to its issue, with the repository named when the issue lies in another one. In such a project the agent proposes an issue for a point without one and creates it when the user agrees. The convention and the journal and action layer templates say so in full, `practice.md` names the pointer, and the skill says the same from its version 2.0.0.
- The page carries a start prompt in the section Skill, which lets an agent install the skill and run `orient`. It replaces the shell block, and the installation by hand stays in the README of the skill repository.

## 1.0.0, 2026-11-14

The first numbered release, prepared to accompany the paper on Promptotyping.

### What the repository holds

- `templates/` with eleven templates of the Promptotyping Documents in English, `project`, `data`, `domain-knowledge`, `specification`, `design`, `architecture`, `testing`, `plan`, `journal`, `index` and `action-layer`, and the convention they follow. This repository is their single source, and each file is addressable as `https://dhcraft.org/Promptotyping/templates/<name>.md`.
- `knowledge/`, the knowledge base of this project, written with its own templates and published on the site as the worked example. `practice.md` describes the four forms of work, the three kinds of checking and the limits of the artefact.
- `case-studies/` with the documented projects, each with its role, its artefact and its links.
- One page at https://dhcraft.org/Promptotyping/ with the definition, the figure of the practice, the five subcommands of the skill, the templates, the knowledge base, the use cases and the citation.

### Changed against the state before the release

- Terms follow the paper. Promptotyping is a working practice for translating research data and their contexts, with frontier LLM agents, into research artefacts that fit the researchers' purposes and ways of working. A Promptotype is a prototype taken together with the project knowledge base and the research data from which it was built. The figure of the practice was brought into line with these definitions.
- The journal carries the open points. It opens with a section `## Open`, condensing keeps the five newest entries and appends the older ones to `journal-archive.md`, and `knowledge/handoff.md` is gone.
- The templates `handoff`, `user-stories`, `report`, `technology`, `integration` and `verification` are retired. Their rules that a project needs went into `journal` (the section `## Open`), `specification` (epics and user stories), `architecture` (shared technology baseline, interfaces to other projects) and `testing` (claims carried outside the project).
- The skill lives in the repository `DigitalHumanitiesCraft/promptotyping-skill`, which is its single source, in version 2.0.0 with the subcommands `orient`, `explore`, `distill`, `curate` and `handoff`.

### Removed

- The multi-page portal with its routing, its Markdown renderer, the data catalogues and the pages Application, Checking, Artefact and boundary, Worked workflow, Tutorial, Best Practices, Technology Baseline, Working environment and Skills. What they said about the practice is condensed in `knowledge/practice.md`.
- The glossary with its term index, the Vault view with the Grounded Vault instance, the introduction page, the dated records under `snapshots/`, the benchmark with its planning documents, the video transcripts, the schema file and the consistency tooling with its tests.
- The earlier wording of the journal, which stays in the Git history.

Addresses of the retired pages end on the start page or the not-found page. In a browser, an address of a template that still exists is led to its new place by the not-found page. An agent that fetches an old address receives the not-found status and reads the template at its new address.
