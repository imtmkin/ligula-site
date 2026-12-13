# CLAUDE.md — Claude Code 用

共通のルールは `AGENTS.md` にある。**Codex と同じ決まりで動くので、ここには重ねて書かない。**

@AGENTS.md

## Claude Code だけのこと

- **プレビュー**は `.claude/launch.json` の `ligula-next`(ポート 8791)。worktree で作業するときは別ポートで起動する。
- **HANDOVER.md と TASKS.md は、このリポジトリの外**(`/Users/imaitomoki/work/maimai_os/ligula/web/ai/`)にある。
  `.claude/settings.json` の `additionalDirectories` で、読み書きできるようにしてある。
- **見た目を直すとき**は Taste Skill(`design-taste-frontend`)、**実装の正しさ**は `modern-web-guidance` を使う。
  どちらも `maimai_os` の `.claude/skills/` にある。検査は壊れ探しにだけ使い、見た目の判断は今井に出す。
- `maimai_os` から入ったときは、Ligula室の部隊(`lg-coder` 実装、`lg-reviewer` 公開前のチェック)に渡してよい。
  部隊も push とデプロイはしない。
- **利用制限が近づいたら**、区切りのいいところで AGENTS.md 5章(HANDOVER と TASKS の更新)を先に済ませる。
  続きは Codex が HANDOVER から拾う。
