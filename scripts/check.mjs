// Checks the repository: `node scripts/check.mjs`. Plain Node, no dependencies.
//
//   node scripts/check.mjs                 what can be checked from this repository alone (GitHub runs this)
//   node scripts/check.mjs --app ../app    also against the site's code: the tools it has and the fields they take
//   node scripts/check.mjs --app ../app --write    after the site's tools changed: rewrite tools.txt and fields.txt
//
// A skill is tried on real requests: every skill has at least one case in evals/ tagged with its name
// (`claude plugin eval .` runs them; AGENTS.md says how).
//
// A skill names the server's tools and their fields in backticks (`save_post`, `publish_at`). tools.txt holds the
// tools' names and fields.txt the other names the skills use, both taken from the site's code, so a renamed tool or
// field fails here and not in an editor's conversation.
import { existsSync, readdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";

const root = resolve(import.meta.dirname, "..");
const args = process.argv.slice(2);
const appAt = args.includes("--app") ? resolve(args[args.indexOf("--app") + 1] ?? "") : null;
const write = args.includes("--write");

const problems = [];
const bad = (where, what) => problems.push(`${where}: ${what}`);
const read = (path) => readFileSync(join(root, path), "utf8");
const lines = (path) =>
  existsSync(join(root, path))
    ? read(path)
        .split("\n")
        .map((l) => l.trim())
        .filter(Boolean)
    : [];
const json = (path) => {
  try {
    return JSON.parse(read(path));
  } catch (e) {
    bad(path, `not JSON (${e.message})`);
    return {};
  }
};

// ---- the manifests ----
const claude = json(".claude-plugin/plugin.json");
const portable = json("plugin.json");
const market = json(".claude-plugin/marketplace.json");
const openMarket = json(".agents/plugins/marketplace.json");
const claudeMcp = json(".mcp.json");
const portableMcp = json("mcp.json");

if (claude.name !== "blognews") bad(".claude-plugin/plugin.json", 'the name is "blognews" for good');
for (const [path, m] of [
  ["plugin.json", portable],
  [".claude-plugin/marketplace.json", market.plugins?.[0] ?? {}],
  [".agents/plugins/marketplace.json", openMarket.plugins?.[0] ?? {}],
])
  if (m.name !== claude.name) bad(path, `the plugin's name is not "${claude.name}"`);
if (portable.version !== claude.version) bad("plugin.json", "its version differs from .claude-plugin/plugin.json");
if (!/^\d+\.\d+\.\d+$/.test(claude.version ?? "")) bad(".claude-plugin/plugin.json", "the version is not 1.2.3");
if (portable.description !== claude.description) bad("plugin.json", "its description differs from Claude's manifest");

const urls = [claudeMcp, portableMcp].map((m) => m.mcpServers?.blognews?.url);
if (!urls[0] || urls[0] !== urls[1]) bad("mcp.json", "the two files name different addresses");
if (urls[0] && !/^https:\/\/[a-z0-9.-]+\/api\/mcp\/$/.test(urls[0])) bad(".mcp.json", "the address is not the site's");
// claude.ai and Cowork refuse a plugin with a top-level bin/
if (existsSync(join(root, "bin"))) bad("bin/", "a plugin with this folder can't be added in Claude's chat");

// ---- the skills ----
const NAME = /^[a-z0-9]+(-[a-z0-9]+)*$/;
const skills = existsSync(join(root, "skills"))
  ? readdirSync(join(root, "skills")).filter((d) => statSync(join(root, "skills", d)).isDirectory())
  : [];
if (!skills.length) bad("skills/", "no skill yet");

/** The frontmatter's fields (one line each: `name: value`) and the text under it. */
function parts(path) {
  const text = read(path);
  const m = /^---\n([\s\S]*?)\n---\n([\s\S]*)$/.exec(text);
  if (!m) return bad(path, "no frontmatter between two --- lines"), null;
  const fields = {};
  for (const line of m[1].split("\n")) {
    const f = /^([a-z_-]+):\s*(.*)$/.exec(line);
    if (!f) return bad(path, `a frontmatter line is not "field: value": ${line}`), null;
    fields[f[1]] = f[2];
  }
  return { fields, body: m[2] };
}

// the eval cases: evals/<case>/prompt.md, tagged with the skills it tries
const cases = existsSync(join(root, "evals"))
  ? readdirSync(join(root, "evals"))
      .filter((d) => existsSync(join(root, "evals", d, "prompt.md")))
      .map((d) => {
        const p = parts(`evals/${d}/prompt.md`);
        if (!existsSync(join(root, "evals", d, "graders"))) bad(`evals/${d}`, "no graders");
        return { name: d, tags: (/^\[(.*)\]$/.exec(p?.fields.tags ?? "")?.[1] ?? "").split(",").map((t) => t.trim()) };
      })
  : [];
for (const c of cases)
  for (const t of c.tags) if (!skills.includes(t)) bad(`evals/${c.name}/prompt.md`, `the tag ${t} is no skill`);

const named = new Set(); // every `snake_case` name the skills write
for (const skill of skills) {
  const path = `skills/${skill}/SKILL.md`;
  if (!existsSync(join(root, path))) {
    bad(path, "missing");
    continue;
  }
  const p = parts(path);
  if (!p) continue;
  const { name, description = "", ...rest } = p.fields;
  if (name !== skill) bad(path, `name is "${name}", the folder is "${skill}"`);
  if (!NAME.test(skill) || skill.length > 64) bad(path, "a name is lowercase letters, digits and single hyphens");
  if (Object.keys(rest).length) bad(path, `only name and description: ${Object.keys(rest).join(", ")}`);
  if (!description.startsWith("Use when")) bad(path, 'the description starts with "Use when"');
  if (description.length > 1024) bad(path, `the description has ${description.length} characters, 1024 at most`);
  // what YAML would read as something else than text
  if (/^["'>|&*!%@`{[]|: | #|---/.test(description)) bad(path, "the description needs quoting in YAML: reword it");
  if (!/BlogNews/.test(description)) bad(path, "the description names BlogNews, so the skill is not taken for another site's");
  const size = p.body.split("\n").length;
  if (size > 150) bad(path, `${size} lines: move the long part into references/`);
  if (!cases.some((c) => c.tags.includes(skill))) bad(`evals/`, `no case is tagged ${skill}: the requests this skill was tried on`);

  const files = readdirSync(join(root, "skills", skill), { recursive: true }).map(String);
  for (const file of files.filter((f) => f.endsWith(".md"))) {
    const text = read(`skills/${skill}/${file}`);
    for (const m of text.matchAll(/`([a-z][a-z0-9]*(?:_[a-z0-9]+)+)`/g)) named.add(m[1]);
    // a skill folder stands alone: the site may serve it by itself one day
    for (const m of text.matchAll(/\]\(([^)]+)\)/g))
      if (!/^https:\/\//.test(m[1]) && (m[1].includes("..") || !existsSync(join(root, "skills", skill, m[1]))))
        bad(`skills/${skill}/${file}`, `the link ${m[1]} leaves the skill's folder or leads nowhere`);
    if (/bn_mcp_[A-Za-z0-9]{8}/.test(text)) bad(`skills/${skill}/${file}`, "a key");
  }
}

// ---- the tools and fields the skills name ----
let tools = lines("tools.txt");
let fields = lines("fields.txt");
if (appAt) {
  const dir = join(appAt, "src/lib/mcp/tools");
  if (!existsSync(dir)) bad("--app", `${dir} is not there`);
  else {
    const source = readdirSync(dir)
      .filter((f) => f.endsWith(".ts") && !f.includes(".test."))
      .map((f) => readFileSync(join(dir, f), "utf8"))
      .join("\n");
    const real = [...source.matchAll(/^\s+name: "([a-z_]+)",$/gm)].map((m) => m[1]).sort();
    const others = [...named].filter((n) => !real.includes(n)).sort();
    for (const n of others)
      if (!new RegExp(`\\b${n}\\b`).test(source)) bad("skills/", `\`${n}\` is neither a tool nor a field of the site's server`);
    if (write) {
      writeFileSync(join(root, "tools.txt"), real.join("\n") + "\n");
      writeFileSync(join(root, "fields.txt"), others.join("\n") + (others.length ? "\n" : ""));
      tools = real;
      fields = others;
    } else {
      if (real.join() !== [...tools].sort().join()) bad("tools.txt", "differs from the site's tools: run with --app … --write");
      if (others.join() !== [...fields].sort().join()) bad("fields.txt", "differs from what the skills name: run with --app … --write");
    }
  }
}
for (const n of named) if (!tools.includes(n) && !fields.includes(n)) bad("skills/", `\`${n}\` is in neither tools.txt nor fields.txt`);

if (problems.length) {
  console.error(problems.map((p) => `✗ ${p}`).join("\n"));
  process.exit(1);
}
console.log(`✓ ${skills.length} skills, ${tools.length} tools${appAt ? ", checked against the site's code" : ""}`);
