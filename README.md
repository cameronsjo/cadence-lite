# cadence-lite

A small, portable workflow for coding agents: orient, resolve consequential
choices, build, review, and leave enough context to resume.

The skills work without hooks, a plugin runtime, or native subagents. Optional
agent adapters add independent review and bounded documentation work.
Claude Code can also load the skills and core agents as one plugin (below).

## Codex plugin

Install the repository as a plugin to load all eleven skills and their bundled
specialist review briefs together. The plugin uses the existing `skills/` tree;
there is no second copy of the workflows to maintain. Codex reads
`.codex-plugin/plugin.json`; the root `plugin.json` is the same plugin described
in the portable [agent-plugins](https://agent-plugins.org) format for other hosts.
`tests/manifest.test.mjs` keeps the manifests' versions and licenses, and the
skill totals written in this README and the Codex description, in step.

For local installation, follow the [personal marketplace setup](https://developers.openai.com/plugins/build/plugins#install-a-local-plugin-manually)
to expose this checkout as an entry named `cadence-lite` in a marketplace named
`personal`, then run:

    codex plugin add cadence-lite@personal

Start a new thread after installation. Remove separately installed copies of these
skills to avoid loading both the standalone and plugin versions. Plugin installation
does not register the optional native agent TOMLs; the bundled review briefs work
with generic subagents, or use the separate native agent installer below.

To distribute updates from GitHub, a personal or shared marketplace can point its
`cadence-lite` entry at this repository using a Git source:

```json
{
  "name": "cadence-lite",
  "source": {
    "source": "url",
    "url": "https://github.com/cameronsjo/cadence-lite.git",
    "ref": "<reviewed commit SHA>"
  },
  "policy": {
    "installation": "AVAILABLE",
    "authentication": "ON_INSTALL"
  },
  "category": "Productivity"
}
```

Pin `ref` to a commit you have reviewed, not `main`, so a copied entry does not
track unreviewed pushes. The plugin manifests must be present on that ref before
the entry can install. A local source is refreshed by reinstalling from its marketplace;
Git-backed update behavior is controlled by Codex. Do not assume local installs
poll GitHub automatically. See the [official plugin documentation](https://developers.openai.com/plugins/build/plugins).

## Install the skills

With Node.js and Git available, install the five core skills into the current
project for the harnesses you use:

    npx skills add cameronsjo/cadence-lite \
      --skill intro attune polish outro capture \
      --agent pi codex claude-code opencode

Remove harness names you do not use. Add --global for personal installation
across projects. Preview discovery with:

    npx skills add cameronsjo/cadence-lite --list

Optional workflows can be selected separately:

    npx skills add cameronsjo/cadence-lite \
      --skill triage adapt improve-repo writing-pull-requests raising-ambition perf-audit --agent codex

The [skills CLI](https://github.com/vercel-labs/skills) installs skill folders and
their references; it does not register the native subagents below. Use
npx skills update to update skills installed this way.

Pi also supports a skills-only Git package:

    pi install git:github.com/cameronsjo/cadence-lite

The explicit Pi manifest loads all eleven skills, including the six optional
workflows, and no extensions. Use Pi's resource configuration to disable unwanted
skills. Choose either Pi's package manager or npx skills for a given installation,
so you do not load the same skills twice. See [Pi packages](https://github.com/earendil-works/pi/blob/main/packages/coding-agent/docs/packages.md).

Harnesses that discover `~/.agents/skills/` (such as Antigravity) can symlink
the skill directories directly from a verified checkout.

### Claude Code plugin

Claude Code can load the repository as a plugin. It brings all eleven skills
under the `cadence-lite:` prefix and the four core agents. It has no hooks.

    claude plugin marketplace add cameronsjo/cadence-lite
    claude plugin install cadence-lite@cadence-lite

Choose the plugin or npx skills and the agent installer for Claude Code, not
both, so the skills and agents do not load twice.

### Claude Code on the web

A cloud session whose working directory sits above its cloned repositories, as a
multi-repository session's does, does not read their `.claude/` folders; it does
read `~/.claude`. Install the plugin there from the environment's setup script,
with the same two lines:

    claude plugin marketplace add cameronsjo/cadence-lite
    claude plugin install cadence-lite@cadence-lite

A cloud session starts in a new container, so the install has to come from that
script. Declaring the marketplace in `~/.claude/settings.json` is not enough: a
marketplace declared there with a GitHub source is fetched while a session
starts, and its plugin loads only in the next one. Append `@<branch or tag>` to the repository to hold one
revision; a commit is not accepted there.

These commands, like npx skills and Pi above, install whatever the chosen
revision holds, with no review step of their own. The repository's pull-request
review is that step.

## The rhythm

| Skill | Use it when | Result |
| --- | --- | --- |
| [intro](skills/intro/SKILL.md) | A session opens with a greeting or desk-status request | Current state and useful next moves |
| [attune](skills/attune/SKILL.md) | Planning is requested or consequential choices remain | A reviewed plan with status, next action, and completion criteria |
| [polish](skills/polish/SKILL.md) | Preparing or reviewing a branch for a PR | Findings, authorized fixes, and evidence for the final change |
| [outro](skills/outro/SKILL.md) | Ending the session | Durable stopping point and disposition of loose ends |
| [capture](skills/capture/SKILL.md) | A side idea interrupts the task | A durable note and return to the task |
| [triage](skills/triage/SKILL.md) | Reviewing accumulated ideas or a backlog | An ordered shortlist with reasons |
| [adapt](skills/adapt/SKILL.md) | Learning from demonstrated workflow friction | A proportionate improvement or a reason to make no change |
| [improve-repo](skills/improve-repo/SKILL.md) | Improving repository delivery through a real task | Verified improvements within a bounded scope |
| [writing-pull-requests](skills/writing-pull-requests/SKILL.md) | Writing a PR description, commit message, or review comment | Text a reader who missed the session can act on |
| [raising-ambition](skills/raising-ambition/SKILL.md) | Asked to think bigger, raise the bar, or push an approach further | A raised ask or in-scope upgrades with an outside judge |
| [perf-audit](skills/perf-audit/SKILL.md) | Auditing a repo for bottlenecks, latency spikes, or hot-path inefficiencies | Baseline/after benchmarks and verified optimizations |

On Codex, outro, improve-repo, and adapt run only when invoked by name
(`$outro`, `$improve-repo`, `$adapt`). Each ships an `agents/openai.yaml` that
sets `policy.allow_implicit_invocation: false`, which hides the skill from the
model; see [Codex skills](https://learn.chatgpt.com/docs/build-skills). Other
harnesses ignore the file and may still select these skills from a request.

There is no execute skill. Specified small changes proceed directly. Existing
approval persists; a request for analysis does not authorize implementation.
Capture, triage, and reflection do not automatically authorize external writes.

Polish identifies the actual repository, base, and complete changed-file set;
selects relevant reviewers; records findings and dispositions; and checks the
final change. A missing or failed review stays visible. Plan review is conditional
on a substantial plan, with additional roles selected by the affected surface.

## Optional native agents

All ten roles are defined once under [agents/](agents/manifest.json).
Generated skill-local copies let Attune and Polish use their briefs even when
native agents are absent. Native names begin with cadence-lite- to coexist with
full Cadence and other agent collections.

| Installation group | Roles |
| --- | --- |
| core (default) | plan-reviewer, code-reviewer, security-reviewer, agent-experience-reviewer |
| all | The core roles plus performance-reviewer, red-team-reviewer, security-posture-reviewer, user-experience-reviewer, operability-reviewer, doc-writer |

Core means available, not compulsory on every change. Reviewers return findings;
doc-writer updates assigned documentation from verified behavior.
The roster excludes Cadence Voice and domain-specific plugin agents.

Clone a stable checkout and run the installer with Node.js 22 or newer:

    git clone https://github.com/cameronsjo/cadence-lite.git
    cd cadence-lite
    node scripts/install-agents.mjs --agent codex --project /absolute/path/to/project --dry-run
    node scripts/install-agents.mjs --agent codex --project /absolute/path/to/project

Choose one of codex, claude-code, opencode, or pi. Add --group all for the full
roster. Replace --project PATH with --global for a personal install.
Restart the harness after installation.

| Harness | Project location | Personal location |
| --- | --- | --- |
| Claude Code | .claude/agents/ | ~/.claude/agents/ |
| Codex | .codex/agents/ | ~/.codex/agents/ |
| OpenCode | .opencode/agents/ | ~/.config/opencode/agents/ |
| Pi | .pi/extensions/cadence-lite/ | ~/.pi/agent/extensions/cadence-lite/ |

The installer copies definitions and records their hashes. Repeating the same
install is harmless. After updating and verifying your checkout, use the same
command with --update: it replaces only files unchanged since installation.
Locally edited or conflicting files are preserved and cause the operation to
stop before writing. Reconcile those files deliberately before retrying.
A symlink inside the destination (such as a linked `.codex` folder or
manifest) is refused; use the real location or install manually. The project
or home folder you name is resolved first, so it and any links above it (such
as macOS `/tmp`) are followed. Unselected existing roles are retained.

To remove an installation, remove only the cadence-lite-prefixed definitions and
their .cadence-lite-install.json from the chosen native agent directory. For Pi,
remove the dedicated extensions/cadence-lite directory. Skill removal is separate:
use the installer that placed the skills.

### How dispatch differs by harness

The adapters use the documented
[Claude Code](https://code.claude.com/docs/en/sub-agents),
[Codex](https://learn.chatgpt.com/docs/agent-configuration/subagents), and
[OpenCode](https://opencode.ai/docs/agents/) formats. They omit model and memory
settings so the harness supplies its normal configuration.

Claude Code, OpenCode, and Pi reviewers have file-reading tools and no shell or
write tools by default. Codex reviewers use its read-only sandbox. This allows
source inspection without claiming live command execution; the caller runs
authorized checks and supplies evidence. The documentation writer has editing
capabilities, bounded by its task instructions and host permissions.
A tool list alone is not an OS sandbox.

Pi's optional adapter registers cadence_lite_dispatch. A request such as
"Use cadence-lite-code-reviewer on this branch" starts a fresh Pi process in
the current directory, with the parent's selected model and thinking level.
It accepts one bounded task per call and allows at most four concurrent children.
It uses Pi on PATH, so launch parent and child from the same Pi installation.

Children retain project context and normally discovered extensions. They disable
skill/prompt-template loading and this extension's recursive dispatch.
Parent-only runtime settings and explicitly supplied extension paths are not
automatically inherited. If those provide required controls, configure the child
equivalently or use an inline review; do not use dispatch to evade a restriction.
The extension adds no sandbox or approval bypass.

Child output is bounded; launch errors, malformed output, model errors, incomplete
responses, cancellation, timeout, and empty reports fail visibly. A child finding
real defects is still a completed review, not a transport failure. Prompt files
are removed when the child finishes, and no child transcript is retained.
Pi supports this process architecture through its
[official subagent example](https://github.com/earendil-works/pi/blob/main/packages/coding-agent/examples/extensions/subagent/README.md).

## Updating and validating the package

The agent manifest, role bodies, and shared contract are the source of truth.
After changing them:

    npm run generate
    npm run check
    npm test

Generation and installation require Node.js 22+. Tests also use Python 3.11+
to parse actual Codex TOML. There are no npm dependencies or build step for
skill-only consumers. CI checks generated freshness, isolated skill references,
native installation and update behavior, and the Pi process boundary.

These checks establish packaging and fixture behavior. They do not establish
live acceptance on every harness/model. See [validation](docs/validation.md)
for the exercised boundaries and remaining checks.

## Relationship to full Cadence

Lite keeps portable workflow decisions and specialist briefs. Full Cadence adds
runtime enforcement, coordination, routing, and a wider skill surface. Install
those capabilities when they help the work; a harness supporting plugins is
not by itself a reason to load a larger instruction set. The lite plugin is the
small option; full Cadence's plugins are the larger ones.

## License and contributions

Apache-2.0 with the Commons Clause; see [LICENSE](LICENSE). This is
source-available, not OSI-approved open source.

See [CONTRIBUTING.md](CONTRIBUTING.md).
