# AGENTS.md

Guidance for coding agents (Claude Code, Codex and others) and people who change this repository: the skills that teach
an AI app the BlogNews newsroom's work through the site's MCP server.

What is written here steers an AI that works on the live site as an editor, with that editor's rights. A wrong sentence
in a skill is a wrong action on blognews.am.

## The other repositories

The site itself is `blognewsam/blognews` (private, usually cloned beside this one as `../app`): its MCP server is
`src/lib/mcp/`, its help `src/help/`. This repository holds no code of the site and reads it only in the check below.

The site serves these skills itself, to an AI app that takes skills from a server: it has this repository as a git
submodule (`src/mcp-skills`) and serves the `skills/` folder at the commit it names. So a change merged here reaches
the editors two ways: an app with the plugin loads `main`; the site serves it once the app moves its submodule
(`git submodule update --remote src/mcp-skills` there, a commit, a deploy). The app says which connection gets which
skill (`SKILL_NEEDS` in its `src/lib/mcp/skills.ts`): a new skill needs its line there, or the site serves it to nobody.

## Commands

No build step and no dependencies: Markdown, JSON and one Node script (Node 22 or later).

```bash
node scripts/check.mjs                       # the manifests, every skill's frontmatter, names, sizes, links, eval cases
node scripts/check.mjs --app ../app          # also: every tool and field a skill names exists in the site's code
node scripts/check.mjs --app ../app --write  # after the site's tools changed: rewrite tools.txt and fields.txt
claude plugin validate .                     # Claude's own check of the plugin
claude plugin eval . --model sonnet --no-publish   # the eval cases, with the skills and without them
claude plugin eval . --case 'publish-*' --runs 1 --ablation none --no-publish   # one case, once, while writing
```

## What is where

- `skills/<name>/SKILL.md`: a skill. Longer material goes in `skills/<name>/references/`.
- `.claude-plugin/` (Claude), `plugin.json` and `.agents/plugins/` (ChatGPT, Codex and the portable format), `.mcp.json`
  and `mcp.json` (the site's address): the manifests. The plugin's name, `blognews`, never changes; the version is
  raised in both `plugin.json` files with every release.
- `evals/<case>/`: a request an editor might type (`prompt.md`), what a good run does (`graders/`), and the answers of
  the site's tools it runs against (`evals/mocks/site/`, with a case's own in its `mocks/`).
- `tools.txt`, `fields.txt`: the names of the site's tools and fields the skills use, written by the check from the
  site's code.

## How a skill is written

- **A skill holds the routine and the judgment; the site keeps the rules.** What to ask, the order of the tools, what
  to show, what good looks like. A rule of the panel (what a post needs, a length, what a place takes) is not restated:
  the skill names the help topic (`read_help`) or lets the tool refuse. A second copy of a rule goes stale.
- **Show, then act** is the owner's decision (31 Dec 2026): whatever a reader could see waits for the editor's yes;
  drafts off the site and reads do not. Every skill opens with its own line of it, because an app may load one skill
  without the others.
- **A skill folder stands alone:** no link out of its folder, relative paths only, `name` equal to the folder's. The
  site serves each folder by itself (the MCP Skills extension).
- **The description says when to use the skill, not what it does:** it starts with "Use when", names BlogNews, and
  lists what an editor would ask for. An app that reads a summary of the steps follows the summary and skips the
  skill.
- **Tools and their fields are named in backticks, exactly:** `save_post`, `publish_at`. The check finds a name the
  site does not have.
- Only what was seen in the site's code, its help, or its data is written. What could not be confirmed is left out.
- English, plain words, short. The AI answers in the editor's language; Armenian and Russian examples are quoted as
  the newsroom wrote them. A skill over 150 lines moves its long part to `references/`.
- Nothing secret: no key, no internal address, nothing the panel's help does not already tell an editor.

## How a skill is tried

- **No skill and no change to one without a case that fails without it.** Write the request first, run it without the
  skills (`--ablation none` on an empty change, or read the `W/OUT` score), and see what the AI does wrong. A case
  that scores the same with and without the skills shows nothing.
- A case has one judge on the last message (`type: llm`, with plain PASS and FAIL conditions) and step checks that
  cost nothing (`tool_used` with `min: 0`, `max: 0` for what must not be called before a yes).
- The cases run against recorded answers, not the site: `evals/mocks/site/<tool>.md` is what the tool answers,
  `_tools.json` the site's real tool list. They are named `site`, not `blognews`, on purpose: a server the plugin
  does not declare is there in the run without the skills too, so the two runs differ only by the skills.
- After the site's tools change, record `_tools.json` again from a local site (`tools/list`), and correct the answers
  that changed shape.
- Before a release, try one real conversation on a local copy of the site: ask for a post, see the preview, answer
  yes, and look at the post and its History line.

## Working rules

- Run `node scripts/check.mjs --app ../app` and the eval cases of the skills you changed before calling a change done.
- `main` is what editors' apps load. It is protected, for admins too: a change arrives by pull request, rebased onto
  main (the rule is kept in the `infra` repository). GitHub runs `node scripts/check.mjs` on each one
  (`.github/workflows/check.yml`); the check against the site's code and the eval cases are yours to run.
- Commits follow Conventional Commits (`feat(skills): …`, `test(evals): …`, `docs: …`), small and of one thing each.
