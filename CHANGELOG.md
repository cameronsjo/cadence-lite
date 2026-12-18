# Changelog

## Unreleased

- Codex manifest follow-ups: declare the `Read` and `Write` capabilities and say
  in the description what else the workflows do with your go-ahead, add the
  license to both plugin manifests, pin the README's Git-source example to a
  reviewed commit, explain the root `plugin.json`, and test that versions,
  licenses and skill totals stay in step.

- Package all eleven skills as a Codex plugin with portable and compatibility
  manifests; document native installation and Git-backed distribution.

- Add optional `perf-audit` for benchmark-first performance audits across Rust,
  Go, TypeScript/JS, and shell/CLI code, pairing with `performance-reviewer`.

- Add optional `raising-ambition` for pushing a task, plan, or deliverable
  further along Altitude, Depth, and Range with an explicit scope-change test
  and an outside judge.

- Update the portable specialist roster to ten roles: add `performance-reviewer`,
  fold `developer-experience-reviewer` into `agent-experience-reviewer`, retire
  `test-author` (tests are written directly in Polish), and narrow security
  review on cooperative-guard code.
- Update portable skills: Attune enforces security posture review across every
  route (including security-sensitive recommendation-only reports), searches
  existing options before proposing to build, renames concessions to
  workarounds, and adds optional live-state claim probes to the plan template;
  Polish reports unreasoned safeguard waivers and drops `test-author` dispatch;
  Outro restricts unasked writes in autonomous turns and requires verified
  owners for every surfaced loose end; `writing-pull-requests` keeps
  cross-repo, plan, and tracker pointers out of code comments.
- Changes land through reviewed pull requests merged on GitHub; commits on
  `main` no longer need the maintainer's signature.
- The repository is now a Claude Code plugin and a one-plugin marketplace:
  all nine skills and the four core agents, no hooks. The README gives the
  setup-script lines that load it in Claude Code on the web.
- Outro, improve-repo, and adapt ship Codex metadata (`agents/openai.yaml`)
  with `policy.allow_implicit_invocation: false`, so on Codex they run only when
  invoked as `$outro`, `$improve-repo`, or `$adapt`. Other harnesses are
  unchanged.
- Writing-pull-requests adds a one-line merge danger for a change a revert
  cannot undo.
- Attune holds back an intent question that depends on another one until that
  answer is in.
- The security reviewer accepts a short description that names each kind of
  action its body takes (acting without asking, wrapping another tool, network
  egress, credential access, auto-run). It flags a kind the description never
  admits, not a missing detail.
- Attune plans the closer: work that creates something lasting (a queue item,
  a claim, a flag) with nothing named to end it gets a closer planned in, which
  the user can strike. It also names concessions: workarounds for a platform
  limit, each limit checked, and for a platform the user owns, a route of fix
  first, deferred, or conceded. The plan template gains `Loop` and
  `Concessions` sections, and the plan reviewer flags open loops and unnamed
  concessions.
- The code reviewer grades behavior a spec never mentions by what a reasonable
  user expects, at the severity it would get had the spec named it. Plan review
  treats an advisory-only report as clean.
- Attune asks before it builds on a guess. Step 1 now checks what the agent
  knows about what the user wants and why; when something that would change what
  gets built is missing, it asks in one message, leading with a guess the user
  can correct. This is not an approval gate: a plan request still ends in a
  presented plan, on stated guesses if the user declines. The description also
  routes a request where a guess at what the user wants would change the result.
- Write every skill description in third person, and link the reviewer briefs
  named in Attune's and Polish's entrypoints directly, following Anthropic's
  skill-authoring best practices.
- Add optional `writing-pull-requests` for PR descriptions, commit messages, and
  review comments written for a reader who missed the session: attributed
  verification and security fixes disclosed through an advisory. Polish points to
  it when installed; the default five-skill installation is unchanged.
- Clarify Polish's changelog step to follow each project's convention; trim generic
  strategy text from improve-repo and a restated prohibition from Outro.
- Add eleven portable specialist roles with generated native Claude Code, Codex,
  OpenCode, and Pi adapters; keep Cadence Voice outside Lite.
- Strengthen Polish with explicit review scope, conditional independent review,
  test/documentation writers, final verification, and honest role outcomes.
- Add conditional plan review and a shared status/next-action plan template.
- Document npx skills and Pi installation; add a collision-safe native installer,
  optional bounded Pi dispatch, generated-file checks, and packaging tests.
- Add optional `improve-repo` for evidence-backed repository delivery improvements,
  grounded in one real task and verified outcomes. Audit requests stay read-only;
  the default five-skill installation and release permissions are unchanged.
- Add optional `triage` for backlog decisions and `adapt` for evidence-backed
  workflow improvements. Both recommend by default and keep writes within the
  user's authorization; the default five-skill installation is unchanged.
- Make planning conditional on unresolved choices and preserve approval through
  the requested delivery. A specified small fix can proceed directly.
- Scope review, capture, and closeout to user authorization; retain evidence
  before completion claims and avoid repeating checks on unchanged targets.
