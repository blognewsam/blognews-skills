# BlogNews skills

The BlogNews admin panel can be connected to an AI app such as Claude or ChatGPT, which then works on the site as the
person who connected it. The connection gives the app the panel's buttons. These skills give it the newsroom's way of
working: what to check, in which order, and when to stop and ask.

With them, an AI app:

- **shows before it acts.** Whatever a reader could see (a post going on the site, a share, the home page, the Trash)
  is shown first and waits for your yes. Drafts and reading need no asking;
- **follows the newsroom's routine** for a post: looks for a double, finds the source, fills the fields the way the
  site expects, saves it off the site and shows it;
- **takes the rules from the site itself**, from its help and from what its tools refuse, not from memory.

## What is inside

| Skill             | It is used when you ask to…                                                    |
| ----------------- | ------------------------------------------------------------------------------ |
| `blognews-basics` | do anything on the site: the habits all the others share                       |
| `publish-post`    | make a post from a link or a text, publish, schedule, translate or change one  |
| `share-post`      | share a post to the social channels, plan a share, or see where a post went    |
| `daily-digest`    | write and post the day's main topics                                           |
| `home-page`       | see the home page or change Օրվա գլխավորը                                      |
| `tidy-lists`      | clean up tags, authors, sections, or check the ads                             |

Each skill is a folder with a `SKILL.md`, the open [Agent Skills](https://agentskills.io) format, so any app that
reads skills can use them.

## Add it to your AI app

You need an account in the BlogNews admin panel. The plugin carries the site's address
(`https://www.blognews.am/api/mcp/`); the app sends you to the site to sign in and to choose **Read only** or **Read
and change**. The panel's help has the whole of it: **Help › Connecting an AI app**.

### Claude (the web, the desktop and phone apps)

1. Open the plugins page: claude.ai/customize/plugins.
2. Press **Add**, then **Add marketplace**, and enter `blognewsam/blognews-skills`.
3. Open **BlogNews** in the list and press **Add**.
4. On the plugin's page, under **Connectors**, connect the site and sign in.

### Claude Code

```bash
claude plugin marketplace add blognewsam/blognews-skills
claude plugin install blognews@blognews
```

Then `/mcp` inside Claude Code signs you in to the site.

### ChatGPT and Codex

```bash
codex plugin marketplace add blognewsam/blognews-skills
```

The ChatGPT desktop app then lists **BlogNews** in its Plugins Directory, under the marketplace of that name.

### Another app

Any app that reads Agent Skills can take the `skills/` folder as it is, and connect to the site by its address.

The steps inside each app are that company's own, as their guides gave them in December 2026.

## Propose a change

The skills are short on purpose. If an AI app did something the newsroom would not, open an issue that says what you
asked, what it did, and what it should have done. Changes to the skills are made by the site's owner.

## For whoever edits this repository

[AGENTS.md](AGENTS.md) says how a skill is written, checked and tried.

MIT licence.
