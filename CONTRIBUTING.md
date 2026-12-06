# Contributing

Thanks for helping! This repository is a mirror: most of its content is copied from
[PMD Sprite Collab](https://github.com/PMDCollab/SpriteCollab) by a weekly job.

## Where does my change go?

| You want to… | Go to |
| --- | --- |
| Draw a missing sprite, fix one, or correct an artist credit | [Sprite Collab](https://github.com/PMDCollab/SpriteCollab). It lands here on the next sync. |
| Report a bug or suggest a feature of the extension | [Poke Agents issues](https://github.com/LeonardLeroy/poke-agents/issues) |
| Improve the sync script, its tests, the workflow or these docs | Here: open an issue first. |
| Ask a question | `#contributing` on the [Discord server](https://discord.gg/rjkrThThhT) |

Pull requests that add or edit files under `sprite/`, `tracker.json` or `credit_names.txt` by hand
are closed: the next sync would overwrite them anyway.

## Set up

```sh
git clone --filter=blob:none --sparse https://github.com/LeonardLeroy/poke-agents-sprites.git
cd poke-agents-sprites
npm test
```

The sparse clone skips the sprites, which are not needed to work on the script. To try a full
sync locally, fetch Sprite Collab the way [the workflow](.github/workflows/sync.yml) does, into
`upstream/`, then run `npm run sync`.

## Rules of the road

- One issue, one branch, one pull request. Branch names: `<type>/<issue>-<slug>`.
- Commits follow [Conventional Commits](https://www.conventionalcommits.org/):
  `fix(sync): keep files whose case changed upstream`.
- `npm test` passes before you push; CI runs the same.
- No dependencies: Node 24 and its standard library only.
- The sync script must never empty or shrink the mirror because of a failed or partial fetch.
