---
title: Journal
project:
  name: Promptotyping specification
  repository: https://github.com/DigitalHumanitiesCraft/Promptotyping
method:
  name: Promptotyping
  url: https://dhcraft.org/Promptotyping/
status: active
language: en
created: 2026-05-09
updated: 2026-12-12
authors: [Christopher Pollin]
generated-with: Claude Code (Claude Fable 5.2, Claude Opus 5.5)
template:
  name: Journal template
  version: 0.7
  url: https://dhcraft.org/Promptotyping/templates/journal.md
related: [project, specification]
---

# Journal

## Open

- The operator's acceptance of the single page is outstanding, with its layout, colours, copy fields, Cite panel and footer as changed on 2026-11-14.
- The start prompt has run three times in one agent with a shell, on one model, with the skill switched off. It has not run in an app without a shell, the upload route that the README of the skill names for such apps is untried, and its first test with a reader who does not program is outstanding.
- GOSSIP, Grounded Vault and Second Brain Vault still carry the earlier footer. Their footers are bilingual through translation keys and their shared files differ from the current ones, so each site takes the footer with a frame at its next update.
- Other repositories carry the addresses published before 2026-11-14 in their `template:` fields. In a browser with JavaScript the not-found page leads the address of a template that still exists to `templates/<slug>.md`, while an agent fetching it receives status 404. The addresses of the six retired templates end on the not-found page, and a repository takes the current name and address at its next substantive update.
- The changelogs keep the earlier wording of the definition as history.
- Of the findings of the two reviews of 2026-11-14 these remain. The second figure counts `plan.md` among the process documents and the convention among the declarative ones. The public texts say that the four forms recur in no fixed order and that Preparation is the researchers' work, on both of which the manuscript is silent. ADR-08 in [specification.md](specification.md) still assigns confirmation to persons alone. The figure says researchers and developers where the texts say research software developers. The design document of the shared DHCraft files asks for one download per file and at most two sentences before a main element, and the page departs from both without saying so.
- `CLAUDE.md` says that the page's stylesheet only lays out the page, while [design.md](design.md) allows recorded overrides of shared values, of which the page now has several. The sentence in `CLAUDE.md` waits for the operator.
- The operator's acceptance of the reworded definition is outstanding, "a working practice in which research data and their contexts are translated into research artefacts with frontier Large Language Model (LLM) agents, so that the artefacts fit the purposes of the researchers and the ways in which they work".
- Promptotyping has not been evaluated with researchers outside the project. Use by external participants, an independently led transfer case, a documented unsuccessful or discontinued path and figures on the resources a project needs remain open. The agent role simulations of 2026-08-22 are a pre-test only.
- Once the paper is published, the page and [project.md](project.md) cite it.
- The convention gives no place for the schema version in a small repository whose navigation lives in `project.md` without an `INDEX.md`.

## Entries

### 2026-12-12 Local preview and published files

Changed. The [README](../README.md#working-on-this-repository) links the local preview to the deployment description. A local download and the archive assembled for publication can differ.

Evidence. The [workflow](../.github/workflows/pages.yml) copies tracked paths and creates the ZIP from the template files and licence. Git tracks no ZIP under `downloads/`.

### 2026-12-12 Exploratory data analysis

Changed. [Exploration](practice.md#exploration) describes when researchers can use exploratory data analysis in an early Promptotype. The example shows how changing the selection of collections can lead to a new question and a requirement for the next iteration.

Evidence. The example specifies which records count in both parts of the proportion when a collection is excluded.

### 2026-12-12 Narrow screens and manuscript status

Found. At 360 CSS pixels the section links needed 390 pixels in a 326-pixel navigation area. The last link was out of view.

Changed. Section links wrap, and narrow screens offer a direct link to each complete diagram. The README, practice and design documents identify the paper as a manuscript in preparation.

Evidence. In Edge the section links fit at 320, 360, 390, 768, 1024 and 1440 CSS pixels. Both SVGs opened by keyboard. The citation link worked with JavaScript disabled. The local server returned 404 for the browser's optional root favicon request on opening a standalone SVG.

### 2026-12-11 Access to evidence in the case studies

Changed. The [README](https://github.com/DigitalHumanitiesCraft/Promptotyping#what-can-a-reviewer-check) links directly to the checks and limits documented in two cases.

Evidence. [SZD-HTR](../case-studies/szd-htr.md#limits) describes the scope of image comparison. [Klawiter Bibliography Rescue](../case-studies/klawiter-rescue.md#limits) identifies the source used to check the extracted records.

### 2026-12-09 This knowledge base migrated to the schema version in the index

- Trigger: the open point that this knowledge base still carried the schema version in every document.
- Changed: the top-level `version:` field is removed from the six documents beside the index, and [INDEX.md](INDEX.md) says that it maintains the schema version. `CLAUDE.md` stated no version rule and is unchanged. `updated` stays as it was in the six documents, as the convention provides for this mechanical edit.
- Found: the skill in the repository `promptotyping-skill` makes no statement that every document carries `version:`. The only version it names is its own in the frontmatter of `SKILL.md`.
- Evidence: `git grep -n -E '^version:' -- knowledge` returns `knowledge/INDEX.md` alone, and `git grep -n -i version -- promptotyping` in the skill repository returns no schema statement.

### 2026-12-09 The schema version stands in the index alone

- Trigger: the operator decided on 2026-12-09 that the schema version of a knowledge base stands once, in the frontmatter of `knowledge/INDEX.md`, and that the other documents inherit it. The convention had asked for the same `version:` in every document, raised together.
- Decided: the convention carries the rule in a section of its own, Schema version, with the operator's wording on `updated`, on `template.version` and on repositories that keep a declared rule until a targeted migration. The index template says that the index maintains the schema version and names domain contracts versioned on their own. The other templates drop `version:` from their frontmatter examples. The convention moves to 0.6 and the index template to 0.6, because their prescribed content changed. The other templates keep their version, as on 2026-11-17, when a rule changed in their text without a new number.
- Changed: `templates/convention.md`, `templates/index.md`, the frontmatter examples of `architecture`, `data`, `design`, `domain-knowledge`, `journal`, `plan`, `project`, `specification` and `testing` under `templates/`, the frontmatter notes of `domain-knowledge`, `plan`, `project` and `testing`, `CHANGELOG.md`.
- Evidence: a search of `templates/` for `Repository schema version` and `consistent across the repository` finds nothing, and `version: [Schema version of the knowledge base]` stands in the index template alone.

### 2026-11-28 Repository citation

- Changed: The Cite section gives the GitHub repository as the copyable reference. A separate link identifies the method article and template bundle archived on 14 July 2026.
- Evidence: [Zenodo record for version 2.0.0](https://doi.org/10.5281/zenodo.21353909).


The entries up to 2026-11-14 are condensed into the milestone entries below, and their full wording stands in the Git history (`git show f211631:knowledge/journal.md`).

### 2026-11-27 Wissensbilanz case study withdrawn

- Trigger: the operator decided on 2026-11-27 to delete the repository `DigitalHumanitiesCraft/vetmed-wissensbilanz` from GitHub, which also ends its live page. The case study linked both.
- Decided: the case study leaves this repository with its row on the page, so that the page links no address that stops answering. The knowledge of the project is kept outside this repository.
- Changed: `case-studies/vetmedai-wissensbilanz.md` removed, its row removed from the section Use cases of `index.html`, `CHANGELOG.md`.
- Evidence: a search of the repository for `wissensbilanz` finds only this entry and the changelog line, and the page served locally lists the remaining use cases without a gap.

### 2026-11-17 Open points as pointers to issues

- Trigger: the operator stated that `## Open` in a journal should also be, and in most cases is, a plain pointer to Git issues. The skill takes this up in its version 2.0.0, and the templates it reads before creating a document said that every point is written out.
- Decided: where a project tracks its work in issues, a point is mostly a pointer with number and title, and the issue holds the detail. A pointer to an issue of another repository names that repository, as in `owner/repo#12`. In such a project the agent proposes an issue for a point without one and creates it only when the user agrees, the operator's choice among proposing, only pointing and creating unasked. A point handed to a named recipient keeps the recipient's name beside the pointer.
- Changed: `templates/convention.md`, section Journal, open points and condensing, `templates/journal.md`, `templates/action-layer.md`, `knowledge/practice.md`, `CHANGELOG.md`, and in `knowledge/specification.md` the date of the skill's version 2.0.0, now 2026-11-17.
- Evidence: commit 552d2d3 of the repository `promptotyping-skill`, part of its version 2.0.0, with the same rule in `references/handoff.md`, step 3 and section Passing a step to someone else.

### 2026-11-15 PNG renders of the two figures beside their SVG sources

- Trigger: the operator asked for the figures to be placed in the manuscript's Google Doc. The Docs interface takes an image only from a public address and only as PNG, JPEG or GIF, and the site held the figures as SVG.
- Decided: the renders lie beside their sources under the same names, `assets/img/promptotyping-practice.png` and `assets/img/promptotype-example.png`. The page keeps showing the SVG files and does not link the renders.
- Changed: the two PNG files, copied unchanged from the folder `figures/` of the manuscript's repository, where they were rendered on 2026-11-14 from the SVG sources of that day.
- Evidence: `promptotype-example.svg` here and the SVG source of the second render are the same file byte for byte, and `promptotyping-practice.svg` differs from the source of the first render in one line of its description text, which is not drawn. The agent looked at both renders before the commit.

### 2026-11-14 The knowledge base contextualises the data, and the example leads to the running project

- Trigger: the operator confirmed the two statements on context and on research data, asked for FR-09 and FR-10 to be built, and objected that the project knowledge base does more than describe the research data. It contextualises them, and the data are used to produce conclusions and findings that lie in the knowledge base. He found the example good and asked for it to be tied to the project on the page, so that a reader can try CorrespExplorer at once.
- Decided: the second figure shows two relations between knowledge base and research data, the knowledge base contextualises the data and findings from the data enter the knowledge base. [practice.md](practice.md#the-project-knowledge-base) states it. Under the example the page links the running tool, its knowledge base, its research data and its description. The templates on the page stand under the three types of knowledge document, with the convention after them. Each use case carries a section Promptotype with its three parts.
- Corrected: the label `describes` in the second figure.
- Changed: `assets/img/promptotype-example.svg`, `index.html`, `assets/css/site.css`, `README.md`, the files in `case-studies/`, [practice.md](practice.md), [specification.md](specification.md), `CHANGELOG.md`.
- Evidence: the commit that carries this entry. The section Promptotype of each use case was written from a listing of the linked repository on 2026-11-14. It states whether the repository has a folder `knowledge/`, agent instructions in its root and a folder `data/`, and it does not judge what those folders hold. A use case without a linked repository says that no public location is given.

### 2026-11-14 What the figures taught, distilled into the practice

- Trigger: the operator asked what the work on the figures had made clearer for the repository and called `distill`.
- Found: the figures show four things that [practice.md](practice.md) did not say in one place. The translation has a direction, context names the research context and the context of a task, the research data stand at the entry and in the Promptotype, and Distillation and curation differ in reach. Read against the [convention](../templates/convention.md), the second figure had `plan.md` under process, although the convention counts a plan among the declarative documents and names `journal.md` alone as process document.
- Decided: [practice.md](practice.md) states the four points and how the five subcommands of the skill relate to the four forms of work. Two of the statements are the agent's reading and are marked as proposals. [specification.md](specification.md) carries two proposed requirements, templates grouped by document type and use cases that name the three parts of their Promptotype. Neither is built.
- Corrected: the second figure shows `journal.md` alone under process and no longer shows `plan.md`.
- Changed: [practice.md](practice.md), [specification.md](specification.md), `assets/img/promptotype-example.svg`, `index.html`, `README.md`.
- Evidence: the commit that carries this entry. The relation of subcommands and forms and the reach of `curate` and `distill` are taken from `SKILL.md` and `references/distill.md` of the skill in version 2.0.0. The operator has not yet read the additions.

### 2026-11-14 The figure of the practice becomes two figures

- Trigger: the operator asked whether the practice could be shown better, chose the split into two figures from three proposals, and then found that the relation between Preparation, Exploration and the research data with their contexts did not fit.
- Found: the single figure showed what exists and how it is connected, and did three jobs at once, the people, the work and the result. It did not show the translation the definition names, from research data and their contexts to an artefact. In the first two-figure state the arrow from the research data ended at the height of Exploration, although [practice.md](practice.md#preparation) has Preparation assemble the material and the research context, and the contexts were only named under a sign for data.
- Decided: the first figure reads from left to right as the definition does, from the research data and their contexts through the four forms of work to the Promptotype as one box. Preparation stands on the left where the material enters, with one sign for the data and one for their contexts, and Implementation stands on the side of the Promptotype. The second figure opens a Promptotype with CorrespExplorer as the example. On the operator's word of the same day an arrow shows that Distillation maintains the knowledge base, the research data keep one name on both sides, and the prototype window of the second figure shows four views the manuscript names, map, timeline, network and topics.
- Rejected: a timeline of iterations, which reads as a phase model and leaves no place for the three kinds of engineering. It may serve teaching.
- Corrected: the first two-figure state, in which the ring kept Preparation on top.
- Changed: `assets/img/promptotyping-practice.svg`, `assets/img/promptotype-example.svg`, `index.html`, `README.md`, [design.md](design.md), `CHANGELOG.md`.
- Evidence: `1350539`, `4438eed`, `f663f93` and the commit that carries this entry. Both figures were read as rendered images, and the published page was looked at in a wide and a narrow window. The file names in the second figure are a selection from the repository of CorrespExplorer as listed on 2026-11-14, and the views in its prototype window are drawn schematically, not taken from the interface. No reader outside the project has seen either figure.

### 2026-11-14 Definitions of the knowledge base brought into line with the manuscript

- Trigger: the first review had listed statements in [practice.md](practice.md), [INDEX.md](INDEX.md), the skill and the templates that the manuscript does not make or that disagree with it, and the operator decided that the public texts follow the paper.
- Decided: acceptance and scholarly validation are kept apart, and acceptance has its own entry among the terms. Confirmation lies with whoever has the expertise a decision requires or with a validated deterministic rule, and agents record no confirmation, scholarly validation, approval or acceptance. An accepted Promptotype can remain work in progress and can be in use before most of its data are confirmed. Distillation is modelling, and it has done enough when a new contributor or an agent can carry the work on from the documents and the project. The practice is called a working practice in the sense of editorial practice, and with LLMs other than those of the three projects it is untried. The agent instructions count among the knowledge documents. Agentic review carries the caveat on a reviewer of the same LLM in place of named criteria. Knowledge curation is described where the work re-enters, and the terms gain entries for the three kinds of engineering, the statuses and the validated deterministic rule. On the page Klawiter-Rescue stands with the other two cases of the paper.
- Rejected: dropping the researchers' confirmation from the procedure of `distill`, which the manuscript does not ask for and does not contradict. Renaming the section Acceptance of the testing template, on which documents in other repositories rest, so its entry now says that it is part of verification and distinct from the acceptance of a Promptotype.
- Changed: [practice.md](practice.md), [INDEX.md](INDEX.md), the templates `convention` and `testing`, `index.html`, and `promptotyping/SKILL.md` and `README.md` of the skill repository.
- Evidence: the commit that carries this entry and the commit of the same day in the skill repository. The comparison by passages of eight words reports none for the changed files.

### 2026-11-14 Two independent reviews and what they corrected

- Trigger: the operator asked for everything to be checked by subagents after a day of changes by several agents.
- Found: one reviewer read sections 1 to 4 of the manuscript in full against the public texts, the other read the page, its stylesheet, the shared files, the knowledge base and the journal, without the page rendered. The definition and the three questions read the same everywhere, the copies of the shared files are identical to their source, every link of the page answers and the start prompt is the same on the page and in the README of the skill. The rewording had weakened the definition, where "suit" stood for the defined term fit, and the account of the Promptotype, where "counts along with" left open whether knowledge base and data are parts of it. `LICENSE` still named folders the repository no longer holds and left out the templates, and it travels in the template archive. The descriptions inside the two figures still carried a sentence of the manuscript. [design.md](design.md), [architecture.md](architecture.md) and comments of the stylesheet described states the page no longer has. No check under NFR-05 had been recorded since the entry on the start prompt.
- Decided: the definition keeps fit and names the agents without "the help of", a Promptotype consists of a prototype, the research data it was built from and the project knowledge base, and the last passages shared with the manuscript in the references of the skill, in three templates and in the figures are reworded. `LICENSE` names the folders of today. The copy field keeps one right edge with the text at every width, and the scrolling frames of the figures take keyboard focus. Findings that touch definitions of the practice stay with the operator and stand under Open.
- Corrected: the statements of this day's earlier entries that the two paragraphs under the figure stand side by side, that a list stands on a raised surface and that the citation stands in a dashed field, valid is [design.md](design.md).
- Changed: `LICENSE`, `index.html`, `assets/css/site.css`, the two figures under `assets/img/`, the templates `convention`, `specification` and `testing`, [design.md](design.md), [architecture.md](architecture.md), `CHANGELOG.md`, and the skill with its references and README in its repository. The footer was refined in the shared files, and the addresses of the page's own files carry a version against stale caches.
- Evidence: `4db884c`, `1552a1a`, `1cf5776`, `e866280` and the commit that carries this entry. Check under NFR-05 of this day: the second reviewer searched the published paths for personal data of third parties, internal notes, review markers and drafts by pattern and found none, without reading every case study in full.

### 2026-11-14 The public texts in their own words

- Trigger: the comparison with the manuscript by passages of eight words had found such passages in [practice.md](practice.md), in `README.md` and in the skill with its README, and the operator decided that all four are put into their own words before the paper appears.
- Decided: every shared passage is reworded with the terms of the paper kept, among them the definition of Promptotyping, the account of the Promptotype, the three types of knowledge documents, the three kinds of checking, the statuses and the second of the three questions, which now reads "Do the sources warrant it?". The definition is the same sentence on the page, in the README, in [practice.md](practice.md), in [INDEX.md](INDEX.md) and in `CITATION.cff`, as FR-02 requires, and the glossary in [INDEX.md](INDEX.md) follows the new wording.
- Changed: [practice.md](practice.md), [INDEX.md](INDEX.md), `README.md`, `CITATION.cff`, `index.html`, and `promptotyping/SKILL.md` and `README.md` of the skill repository.
- Evidence: the commit that carries this entry and the commit of the same day in the skill repository. The comparison by passages of eight words reports none for these seven files.

### 2026-11-14 The page text checked against the manuscript, copy fields and contrast

- Trigger: the operator asked whether the text of the page agrees in content with the paper without being its text, asked for the core terms to stand out, counted too many borders around the section Skill, found the page too grey and asked for the prompt in a dashed field in a code face, as on his slides.
- Found: read against section 2 of the master manuscript, the page shortened verification to checks that can fail, where the manuscript defines it as conformity to a standard the project has accepted, and it said that an agentic review examines against named criteria, which the manuscript does not say. Several sentences of the two paragraphs under the figure stood word for word in the manuscript, against NFR-06. A comparison by passages of eight words also finds such passages in `README.md`, in [practice.md](practice.md) and in the skill and its README, most of them the shared definitions. The design document of the shared DHCraft files already asked for copy fields with a dashed border, the monospace face and an icon inside the field, which the code block did not yet follow.
- Decided: the two paragraphs are rewritten in the page's own words with the content of the manuscript, and each core term stands in bold italics where it is introduced. The code block of the shared files becomes the copy field of their design document. The lines between sections and the frame of the Cite panel are gone, and the page overrides three colour roles for a white ground and darker type. The definition in the lead stays the sentence of the manuscript, as FR-02 requires.
- Changed: `index.html`, `assets/css/site.css`, the shared files under `assets/dhcraft/`, [design.md](design.md). Part of these changes entered the repository with `1350539`, a commit of a parallel session on the second figure.
- Evidence: `1350539` and the commit that carries this entry. After the change the page shares three passages of eight words with the manuscript, the definition, and two that end in a list of the four forms and in the alternative text of the figure. The density check of the first screen passes at both widths.

### 2026-11-14 First run of the start prompt and one text width for the page

- Trigger: the operator asked for a test of the start prompt in a fresh session without the skill, and on seeing the page said "Wir sind hier zu viele Querstriche" and asked where things were not yet lined up.
- Found: the prompt ran once in Claude Code with all customisations switched off, on Claude Opus 5.5, in a folder with an invented table of five letters and the two lines filled in in German. The agent cloned the repository, installed the skill into the project folder, tried to call it and reported that it does not load before a restart. It then followed `orient` from the installed files, changed nothing else, answered in German and in plain words, judged the fit, named the decisions that stay with the user and closed with one question. Its report ran to several hundred words under six headings. The switch that removed the customisations also keeps a newly installed skill from loading, so the run says nothing on whether the skill loads at once in an ordinary session. On the page, a measurement at a width of 1440 pixels found five right edges and sixty elements with a horizontal line, and the start prompt stood in a side column in the monospace.
- Decided: the prompt sets a limit of ten sentences and asks for three things, what was found, whether the practice fits and what comes next. A second run with the word "briefly" in place of a limit had again returned more than five hundred words under five headings, and the third run with the limit returned about three hundred words without a heading. The lead of the page stands in the size of the body text, after which the density check of the first screen passes at both widths. Text, lists, the start prompt and the head of a section share one text width, the lines between rows are gone, the start prompt stands first in its section in the text face, the name column is narrower, a subcommand stands in the regular weight, and the sentence that pointed to the skill repository under the list moved into the sentence before it.
- Corrected: the lists without lines and with their half sentences in the secondary grey, which the operator on seeing them found "schwer lesbar" and "ein bisschen zu grau". Each list now stands on a card, and its text stands in the text colour.
- Corrected: the section Cite at the end of the page and the footer of three loose lines outside the page frame. The operator had to scroll far, read Cite, Citation and CITATION.cff in one place and named the footer of dhcraft.org as the model. Cite is now a panel beside the sections that stays in view, the footer is a dark band in the page frame, and the two paragraphs under the figure stand side by side at its width. The first panel and footer were in turn too many levels and too much text for him, so the panel now has three levels with one row of icon links, and the footer has the mark, one row of icon links and one line for the licence and lies in the shared DHCraft files. The structure measurement and the subtractive pass that the house rules for interfaces prescribe before a page is shown had not been run on the earlier states of this day. The density check of the first screen then reported four text styles where its limit for a page is three, which the lead in the size of the body text resolved.
- Changed: `index.html`, `assets/css/site.css`, [design.md](design.md), and `README.md` of the skill repository.
- Evidence: `7347955`, `6042cf1`, `58e89b1` and the commit that carries this entry. After the change the page has one right edge for text, lists and blocks and a second for the figure, lines only between sections and as the frame of a card or of a block a reader copies, and no horizontal document scroll at 360 pixels.

### 2026-11-14 A start prompt for readers who do not program

- Trigger: the operator explained the start to a reader who directs agents and does not program, and commissioned a prompt that such a reader copies from the page and the README.
- Found: a first draft of some 230 words repeated what the skill already carries, since `orient` changes no file, handles a project with nothing in it and waits for direction, and the boundaries of the skill cover source material and rights. Anthropic's prompting guidance asks for numbered steps only where order matters, for the reason behind an instruction and for plain wording without emphasis, and published onboarding prompts for agents keep the pasted text to a sentence or two and leave the procedure to a file the agent reads. The installation commands of the skill assume a shell, which an agent in a desktop app may lack.
- Decided: one prompt of four sentences and two lines to fill in. It names the repository, asks the agent to check that the skill loads and to say what the reader must do where it cannot install, runs `orient` and asks for an explanation in plain words. It stands on the page in place of the shell block and in the README of the skill repository, which keeps the installation by hand and gains the upload route for apps without a shell. The operator's sentence of 2026-11-10, that whoever uses Promptotyping loads the skill and works in their own words, holds, because the prompt covers the moment before the skill is loaded.
- Rejected: a German version on the page, which NFR-01 excludes, and a start file fetched by a one-line prompt, which would have been a second carrier of the procedure.
- Changed: `index.html`, `assets/css/site.css`, `README.md`, [specification.md](specification.md) (FR-03, US-03), [design.md](design.md), and `README.md` of the skill repository.
- Evidence: the commit that carries this entry. The page was read at 1280 and 360 pixels with the prompt wrapping inside its block, and the published tree was checked under NFR-05 and holds no material beyond the listed paths.

### 2026-11-14 Independent review before the release and version 1.0.0

- Trigger: the texts under `knowledge/` and `templates/` had been written and translated by several agents on one day and read as a whole by no one, and the release tag was pending.
- Found: an agent with a fresh context and no knowledge of the authors' reasoning read the repository against the files and the skill. The knowledge base described parts of a page that was not built, among them a scheme toggle and a retired template archive that the page still offers. The templates carried a retired role name, cited internal notes as evidence and linked repositories that are not public. Several case studies pointed to pages of the retired portal.
- Decided: the knowledge base describes the page as built, the template archive stays, the skill's terms hold where a template differed, and a published knowledge base may keep the earlier wording of its journal in the Git history alone, which the convention now says. Version 1.0.0 is released on this state.
- Corrected: the statements of the first rewrite of this knowledge base about the page, the archive and the document types, valid are [design.md](design.md), [architecture.md](architecture.md) and the [convention](../templates/convention.md).
- Changed: all seven documents of this folder, the twelve files under `templates/`, the case studies, the page's metadata and footer, `README.md`, `CHANGELOG.md` and `CITATION.cff`.
- Evidence: `196d350` and the commit that carries this entry. The review was read-only and its findings were checked against the files before each correction.

### 2026-11-14 condensed 2026-05-09–2026-11-14

- Starting state: `f211631`, the last commit of the journal before the condensing.
- Range: every entry of that state, from 2026-05-09 to 2026-11-14, the five newest included.
- Decided: the earlier wording stays in the Git history alone, and no `journal-archive.md` is kept, because this folder is published and the earlier entries were written in German as internal working notes ([ADR-11](specification.md#adr-11-the-journal-carries-what-is-open)).
- Changed: no entry was appended to an archive, and the entries were folded into the milestone entries below.
- Evidence: `3a8cea0`.

### 2026-11-14 Skill 2.0.0, single sources and the reduction to one page

- Trigger: decisions of the operator on version 2 of the skill, taken with the project partner (issue 6 of this repository), and his commission to keep the repository lean, given in the course of the day and ending in the reduction of the repository to one page, the templates, the use cases and a published `knowledge/`.
- Found: the skill carried eight operations, and each was checked against whether a person calls it at a recognisable moment. Implement is the agent's ordinary work, Synthesise had never been needed, Prune is curation, and processing an inbox falls away because the journal carries what is open. Two independent readers checked the draft, mostly on projects from version 1, on the order of the deep handoff and on a contradiction in `curate` between correcting and not confirming. The Skills page, the start page, the builder of the skill archive, the workflow and two check groups depended on the local copy of the skill. The template mirrors lagged behind their vault source. A move of the site into `docs/` would have pulled the templates to the place of the website or broken the addresses that the skill and other repositories use.
- Decided: the skill becomes version 2.0.0 with five subcommands, `orient`, `explore`, `distill`, `curate` and `handoff`. `curate` has three kinds among which the agent chooses, against the project, as grounding and as review, and `handoff` ends the session as the counterpart of `orient`. Refactoring is no part of the skill. The journal opens with `## Open`, condensing keeps the five newest entries and appends older wording to `journal-archive.md`, and `knowledge/handoff.md` is gone. The repository `promptotyping-skill` is the single source of the skill. The templates live in English under `templates/`, reduced to eleven, with the rules of the retired templates carried into `testing`, `architecture` and `specification`. The site is published from the root through the workflow, and its data files moved to `assets/data/` and left again with the portal. The Vault view with `vault/`, whose sources may be confidential, the glossary, the introduction page, `snapshots/`, the eval cases of the skill, the Skills page, the benchmark, which had never run, and the source material left the repository, and so did the JSON Schema of the frontmatter core and the consistency tooling under `tools/`, since with one page and single-source templates few repeated statements remain to check against one another. Operator: "weniger ist mehr". The repository is reduced to one page, `templates/`, `case-studies/` and `knowledge/`, and the knowledge base is rewritten so that it "describes Promptotyping and how it came about, very compactly and very precisely" (operator, as relayed with the commission) and is published as the worked example.
- Rejected: `ground`, `review`, `specify` and `implement` as calls of their own, because no person calls them at a moment of their own. The move of the site into `docs/`, for the reason above. Redirecting sentences that pointed at the retired views to the convention or the skill repository where the sentence carries without the link.
- Corrected: the decision record of 2026-11-10 that placed the canonical skill in this repository, valid is [ADR-01](specification.md#adr-01-the-skill-has-one-source). The statement of the same morning that the calls `check`, `verify` and `compact` of version 1 remain valid, since the skill dropped them and keeps version 1 under its tag. The journal rule of version 0.6 of 2026-10-29, which condensed without an archive, valid is the journal template 0.7.
- Changed: `knowledge/` rewritten as `INDEX.md`, `project.md`, `practice.md`, `specification.md`, `architecture.md`, `design.md` and this journal. The binding content of `governance.md`, `verification.md` and `plan.md` went into `specification.md`, `practice.md` and `## Open`, and the three files were removed. The German templates and the convention in the operator's working environment were replaced by a pointer to `templates/`.
- Evidence: `7384e36`, `62a6898`, `7e5f712`, `a6155e9`, `8ff85ae`, `4033e9f`, `1bc1728`, `3a8cea0`, `10ac455`, `3736f03`, `2d8522b`, and `d7d87b7` in the skill repository.

### 2026-11-04–2026-11-11 The start page as the level of reuse

- Trigger: the preparation of a workshop on 9 and 10 November 2026, and the operator's commission to bring the repository to a final state before the paper is submitted.
- Found: the portal was a specification documentation of many pages, and in a first draft of the introduction three simulated readers stopped before the first step because program, place of input and terms such as session, skill and commit were missing. The site treated acceptance as a decision after the three kinds of checking, while the paper makes the acceptance of a Promptotype the scholarly validation itself, and it described Distillation as an economy of tokens, which the paper rejects.
- Decided: an introduction page under `intro/` with an invented family correspondence as its example (2026-11-04, withdrawn 2026-11-14). The site adopts three forms of engineering, Knowledge, Context and Agentic Engineering, knowledge curation across all four forms of work and the three kinds of checking (operator decision of 2026-11-05). A publishing workflow with an explicit list of folders replaces the publication of the whole root (2026-11-10). The start page becomes the level from which the practice is reused, in seven parts on the shared DHCraft design, after several rounds of the operator's review. Operator, as recorded on 2026-11-10: "Niemand arbeitet mit langen Prompts zum Kopieren; wer Promptotyping nutzt, lädt den Skill und arbeitet in eigenen Worten." The example on the page therefore shows one sentence in the user's own words per step, and the procedure moved into the skill. The eval cases of the skill left its package (2026-11-11).
- Rejected: rebuilding the old root page as the introduction, because it would have endangered the addresses that other repositories carry. Keeping the eval cases out of the repository through `.gitignore` alone, because they were part of the skill's checks.
- Corrected: the decision record that described the practice as knowledge-driven and named Context and Agentic Engineering as its two foundations (amended 2026-11-05). The acceptance as a separate decision after checking and Distillation as a token principle (2026-11-10).
- Evidence: `e63840b`, `f97cb3d`, `9ec8355`, `10205a6`, `a19d4a9`, `a8b1dc9`, `cc237aa`, `6f1baf9`.

### 2026-10-14–2026-10-29 Manuscript boundary, working practice and the skill repository

- Trigger: the submission of the paper to a journal, which may alone publish it.
- Found: the manuscript had stood in the repository and on the site, and the check tooling failed on its absence. Several sentences of the site and the glossary matched the manuscript word for word.
- Decided: the manuscript left the repository and the site on 2026-10-14, after a byte-identical copy was secured outside the public repository. On 2026-10-28 the material bound to it followed, the paper specification, the review tooling, the figures and the manuscript audits (operator decision), and every sentence of the site that matched the manuscript in a run of eight words was reworded. Promptotyping is called a working practice, because a method would claim an empirical validation that does not exist (author decision of 2026-10-28). The canonical skill is maintained in its own repository, as the operator and the project partner agreed (2026-10-19). The German mirrors call Promptotyping a working practice, and the journal template follows its vault version 0.6 (2026-10-29).
- Rejected: moving the audit originals within the repository, because they are paper material and belong outside it.
- Corrected: the entry of 2026-08-22, after which `skills/promptotyping/` in this repository was the canonical skill.
- Evidence: `ef3fdf4`, `1cba125`, `ad6211d`. The removed files match the starting state `6f0f236`, and the last state of the skill folder lies in `3230c91`.

### 2026-08-09–2026-09-27 Governance, naming contract and the portal scenarios

- Trigger: the migration of the evidence layer to a new template chain, the vault's revision of the convention, and the operator's replacement of the remaining work packages by three verifiable milestones.
- Found: three independent agent instances, each limited to the public pages, could explain the practice, make a conservative fit decision and begin a first iteration, but found that the site placed requirements engineering earlier than the paper, presented `knowledge/` as a methodological obligation and lacked a fit check. Such a simulation is a pre-test and establishes nothing about human usability, comparative effectiveness, transfer or cost. A re-evaluation of the no-build decision found no content requirement that a build step would remove.
- Decided: a governance document as an agent instruction document for authority, status, write-back, rights, publication and escalation (2026-08-17). File names are the primary routing signal, with English function names, `<subject>-<function>.md` for specialisations and `INDEX.md` and `CLAUDE.md` as exceptions (2026-08-21). A separate `knowledge/handoff.md` holds open points (2026-08-21, superseded 2026-11-14). The separate agent interface repository is discontinued after its knowledge was condensed into a record (2026-08-22). The portal follows the path Understand, Evaluate, Apply, with a fit check in the application part (2026-08-22). The English addresses `#overview` and `#application` replace the German ones, which stay as aliases (2026-08-25). A benchmark pilot on real digital humanities data was prepared and never run (2026-09-05, removed 2026-11-14). The paper is the terminological yardstick for the site (operator decision of 2026-09-27).
- Evidence: `774a79c`, `bcd26b0`, `af67590`.

### 2026-07-25–2026-07-31 Specification documentation, English site and the first self-checks

- Trigger: the operator's observation after five work packages that the frontend still looked as before, followed by his precise target of a specification documentation in the manner of a program library or a published ontology.
- Found: the packages had changed content, order and the relation of site and paper, while no package contained a visual rebuild. A fault in the footnote tokenizer had hidden sections 2 to 7 of the rendered paper since `39d7bcf`, visible only in the rendered page, so a change to a render path counts as done only after a look at the rendered document. A consistency pass found the site's own contradictions with the paper after every identifier and anchor had passed, because a rendered page checks structure and not agreement. A document that retold the open points of two steering documents carried three wrong entries out of ten, because it reconstructed the state from memory instead of consulting the files.
- Decided: the site shows one page at a time, with every inactive page kept mounted so that every published address resolves (2026-07-25). The site becomes English throughout, because a specification only in German could not carry the transfer it claims (operator decision of 2026-07-25). Colour encodes one thing, the epistemic function of an artefact, with a single signature band that encodes nothing, and light is the first view (2026-07-26). The site checks its own statements with a script (2026-07-26). The gallery sorts by the five interface functions and by the role a case plays as evidence, genealogy, teaching or further, and volatile quantities leave cards and depth pages (2026-07-26). Exploration is not optional, since either the researchers explore themselves or whoever builds for them has to (operator argument, 2026-07-26). Nothing in the interface opens or closes (operator rule, 2026-07-29), and the specification becomes one page in five parts. Operator, on the plan of 2026-07-29: "setze alles um". Operator, on the revision round of 2026-07-30: "wenn gut begründet, setz alles um; Dokumente löschen, Wissen integrieren". Verification stands for conformance with formalised requirements and validation for the expert judgement of adequacy, with checking as the umbrella word (2026-07-31). The document class is called knowledge documents, and the site says recurrent forms of work instead of phases (2026-07-31).
- Rejected: a full-text search, because reviewers arrive at an address and agents resolve `template:` URIs. A replacement for the deleted document of open points, because the operator wanted the points worked off instead of planned. The term adversarial machine review, which the operator found martial, in favour of a review by an LLM.
- Corrected: the cut of 2026-07-25 that called the expert check verification and the rule check validation, reversed on 2026-07-31. The account of the origin, in which the dissertation introduces Promptotyping and the blog post of April 2025 is its first public description rather than its coinage, and the rewriting of the Bookkeeping Ontology into compact Markdown, from which the knowledge documents grew, took place at the end of 2024 and not a year earlier (2026-07-27).
- Evidence: `39d7bcf`, `b944fac`, `49f5802`, `636f914`, `c702c93`, `7138d2a`, `998aab2`, `f107a4f`, `0883029`.

### 2026-07-19–2026-07-24 Template mirrors, an English core and the paper

- Trigger: the findings of a content audit across the operator's vault, and the merging of a working draft of the paper with the existing version.
- Found: the knowledge base still described the removed phase lane as active. The rendering of templates was entirely data-driven, so a new mirror needed only its file and a catalogue entry.
- Decided: the templates are mirrored from the vault with English function names, and the slug for domain knowledge is `domain-knowledge`, as the template's own field names it (2026-07-19). The core knowledge documents become English so that the knowledge base can serve as the public example of the practice applied to itself (operator decision of 2026-07-23). The licence policy is MIT for code and CC BY 4.0 for text, with a citation identity and an ORCID (accepted by the operator, 2026-07-23). A technology baseline states the rules for the static web tool. British spelling stays, overruling a recommendation of American spelling.
- Rejected: the slug `domaenenwissen`, inconsistent with the concept source. Keeping a document alive only because an identifier in the evidence layer pointed at it, once the identifier could be pinned to a commit.
- Evidence: `2b95587`, `c28cb17`, `b0e933c`, `7c20964`.

### 2026-06-09–2026-06-21 The first site and the operator's review

- Trigger: the plan to build the site, and the operator's review of the first deployment.
- Found: a review of the build plan found that GitHub Pages would not publish the underscore folder `_content/` without `.nojekyll`, and that an address resolved only through `404.html` returns HTTP status 404 and content only after JavaScript.
- Decided: the raw Markdown file is the machine address of a template. The genre vocabulary of the use cases stays out of the interface (operator decision). After the first deployment the lane that marked each paragraph by its phase is removed in favour of an undisturbed reading flow (operator decision of 2026-06-10). Fonts are served locally because the site promises no tracking.
- Rejected: a planned sweep across many repositories by several agents, which the operator stopped before its verification phase, with twelve central findings checked by sample instead (2026-06-09).
- Evidence: `271216a`, `288ef93`.

### 2026-05-09 The radical cut and the first knowledge base

- Trigger: the state of November 2025, a six-phase method with a living paper and decorative modules, judged methodologically outdated.
- Found: a check of the first knowledge base against the template convention found twelve weaknesses, one of them structural. The data template applies only where a project processes or produces data, and this repository mirrors knowledge.
- Decided: a radical cut, with the old state kept in Git. `data.md` is removed and its content becomes the data basis in `project.md`. Templates are addressed as `/promptotyping-document/<slug>` and `#promptotyping-document-<slug>`, with a version only as a sub-anchor on a version change.
- Rejected: the statement that the documents are the source of truth from which code can be generated deterministically, as methodologically imprecise. The address form `/vorlagen/<name>/<version>`, because it wrote a version into every foreign `template:` field and used a German slug.
- Evidence: `fe2d479`.

### 2025-09-18–2025-11-18 The earlier repository

- Trigger: the first publication of Promptotyping as a repository.
- Found: the repository described Promptotyping as an LLM-assisted development methodology in six phases and turned into an interactive academic paper, the living paper, with three decorative modules.
- Changed: replaced on 2026-05-09 by the cut above. Git keeps the state.
- Evidence: `a332223`, `5ed36bc`.

### 2023–2025 Origin of the practice

- Found: Promptotyping grew out of research software development in the digital humanities. A dissertation at the University of Graz (2025) supplied the problem and the vocabulary and introduced the term. At the end of 2024 an ontology of historical bookkeeping was rewritten into compact Markdown, because its full OWL and RDF representations were unsuited to repeated use in a context window, and the knowledge documents grew from that form. The first public description followed on the DHCraft blog in April 2025, and the first elaborated description on L.I.S.A. in January 2026.
- Evidence: https://unipub.uni-graz.at/obvugrhs/12127700, https://dhcraft.org/excellence/blog/Promptotyping, https://lisa.gerda-henkel-stiftung.de/digitale_geschichte_pollin.
