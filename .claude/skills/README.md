# Project skills

Design-process skills available to Claude Code when working in this repository.

Vendored from [designer-skills](https://github.com/julianoczkowski/designer-skills)
by Julian Oczkowski, Apache-2.0 (see `LICENSE`).

| Skill | Use it for |
| --- | --- |
| `design-brief` | Write a design brief through an interview + codebase exploration |
| `information-architecture` | Navigation, content hierarchy, URL patterns, user flows |
| `design-tokens` | CSS variables / Tailwind config: palette, spacing, type ramp |
| `frontend-design` | Build interfaces guided by a named aesthetic philosophy |
| `design-review` | Structured critique: hierarchy, consistency, responsiveness, a11y |
| `brief-to-tasks` | Split a brief into ordered, independently buildable tasks |
| `grill-me` | Stress-test a plan by interrogating each decision |
| `design-flow` | Run the whole sequence above end to end |

These also exist in `~/.claude/skills`. The copies here are the ones to edit,
so changes are versioned with the project and shared with anyone who clones it.

## Updating

```bash
rsync -a --exclude='.DS_Store' <path-to>/designer-skills-main/<skill>/ .claude/skills/<skill>/
```
