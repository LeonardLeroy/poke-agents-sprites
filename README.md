<h1 align="center">Poke Agents Sprites</h1>

<p align="center">
  The sprite mirror behind <a href="https://github.com/LeonardLeroy/poke-agents">Poke Agents</a>,
  the VS Code extension that turns your coding agents into pixel Pokémon working in a lab.
</p>

<p align="center">
  <a href="https://github.com/LeonardLeroy/poke-agents-sprites/actions/workflows/sync.yml"><img alt="Sync" src="https://github.com/LeonardLeroy/poke-agents-sprites/actions/workflows/sync.yml/badge.svg"></a>
  <a href="https://discord.gg/rjkrThThhT"><img alt="Discord" src="https://img.shields.io/badge/Discord-join%20the%20lab-5865F2?logo=discord&logoColor=white"></a>
</p>

Every sprite here was drawn by the artists of [PMD Sprite Collab](https://github.com/PMDCollab/SpriteCollab).
This repository keeps a copy of the files the extension reads, so Poke Agents keeps working even if
the original repository becomes unreachable.

## What is in here

| Path | Content |
| --- | --- |
| `sprite/<dex>/…` | `AnimData.xml`, `credits.txt` and every `*-Anim.png` sheet, forms and shinies included, laid out exactly as upstream. |
| `tracker.json`, `credit_names.txt` | Sprite availability and artist names, used to build the extension's credits. |
| `LICENSE.md` | The CC BY-NC 4.0 license of the sprites. |
| `UPSTREAM` | The Sprite Collab commit this mirror matches. |
| `scripts/sync.mjs` | The sync script. |

Shadow and offset sheets, portraits and anything else the extension does not read are left out.

`screenshots/` holds the screenshots of the [Poke Agents README](https://github.com/LeonardLeroy/poke-agents#readme); the sync leaves it alone.

`pokedex/` holds the animated sprites of the [Poke Agents Pokédex](https://github.com/LeonardLeroy/poke-agents/blob/main/docs/POKEDEX.md); the sync leaves it alone too.

## How it stays up to date

A [GitHub Action](.github/workflows/sync.yml) runs every Monday. It fetches Sprite Collab, copies
new and changed files, removes the ones deleted upstream and commits only when something changed.
If Sprite Collab is unreachable the run fails and the mirror keeps its last copy.

The extension downloads sprites from this mirror first and falls back to Sprite Collab, then keeps
them on disk.

## Contributing

Sprites are never edited here: draw, fix or credit them upstream in
[Sprite Collab](https://github.com/PMDCollab/SpriteCollab) and they arrive here on the next sync.
Improvements to the sync script or the workflow are welcome, see [CONTRIBUTING.md](CONTRIBUTING.md).

## License

- **Sprites** (`sprite/`, `tracker.json`, `credit_names.txt`): drawn by the Sprite Collab artists
  listed in each `credits.txt` and in `credit_names.txt`, licensed under
  [CC BY-NC 4.0](LICENSE.md). Non-commercial use only, with credit to the artists.
- **Code** (`scripts/`, `test/`, `.github/`): [MIT](LICENSE-CODE).

Pokémon and Pokémon character names are trademarks of Nintendo, Creatures Inc. and GAME FREAK inc.
This project is not affiliated with or endorsed by them.
