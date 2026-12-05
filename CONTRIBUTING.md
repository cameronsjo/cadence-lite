# Contributing

Issues and pull requests are welcome.

## How changes land

Machines that consume this repo pull it directly and wire the skill files into a live
agent session, so the content on `main` acts as instructions on every consuming
machine. Pull-request review is the control on that: changes reach `main` through a
reviewed pull request, squash-merged on GitHub once its checks pass. The commits on a
branch do not need to be signed; GitHub signs the squash commit, which satisfies the
repository's signed-commit rule on `main`.

Consuming machines are stricter than that rule: they sync `main` only when its tip is
SSH-signed by a key in [`.github/allowed_signers`](.github/allowed_signers), and
GitHub's own signature is not one of them. So after a merge-button merge, machines
stop syncing until a signed commit lands on top. The `Signed tip of main` workflow
runs on every push to `main` and fails when the tip is not signed by an allowed key,
so the break shows at merge time.

To restore the sync, the maintainer first reviews every commit after the newest one
the machines still accept: the workflow's error prints a `git log -p` range and a
`git diff` (which also shows merge changes). Signing the tip vouches for that whole
range, not only the last pull request. Then, from a machine with an allowed key, they
sign an empty commit built with `git commit-tree` from the tip's own tree, so nothing
staged in their clone can ride along, and push it directly onto `main`; the error
message gives the commands. GitHub accepts that signature only if the key is also
uploaded to the pusher's account as a signing key. Afterwards, check that the workflow
passes on the new tip. This is the one sanctioned direct push:
it changes no content, and the repository's only rule on `main` is the
`require-signed-commits-on-main` ruleset, which requires signed commits and does not
require a pull request. Every content change still goes through a reviewed pull
request.

Keep `.github/allowed_signers` in step with the keys the consuming machines trust; a
key added or removed there changes only the alarm, not what those machines accept.

## What makes a good change here

Each skill is deliberately short, and length is a cost — these files are loaded into an
agent's working context every session that uses them. A change that adds a paragraph
should be able to say what failure that paragraph prevents.

Useful contributions:

- A step that is ambiguous enough that different agents read it differently.
- A wiring recipe for a harness not yet covered in the README.
- A failure mode a skill claims to prevent but does not actually prevent as written.
- An optional skill with a distinct request and useful output, backed by real use
  that demonstrates a gap in the existing skills. Keep the default rhythm small.

Less useful:

- Restating a step in more words.
- Adding vendor-specific instructions to portable skills or role bodies. Native
  tool grants and formats belong in the adapters and generator. Role names and
  their task contracts may be referenced from skills.
- Adding skills that duplicate existing behavior or turn ordinary work into a
  mandatory ceremony. Catalog size and instruction length are costs, not goals.

## Testing a change

Edit role bodies and the shared contract under `agents/`; edit role metadata in
`agents/manifest.json`. Run `npm run generate` after a source change. Native
definitions and skill-local agent briefs are generated, not separately maintained.

Run `npm run check`, `npm test`, and `git diff --check`. Node.js 22+ is required;
tests also use Python 3.11+ for TOML parsing. These checks establish packaging,
reference closure, installer ownership behavior, and the Pi process protocol.

Skill markdown is behavioral code. Also exercise a changed workflow on real work
and record the target, observed result, and limits. An isolated fixture or a parser
check is not live harness acceptance. Keep verification claims bounded by evidence.
