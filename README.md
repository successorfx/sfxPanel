# sfxPanel · VI:MP server administration

**SuccessorFX · Public pre-alpha**

[Find a task or join the queue](https://github.com/successorfx/sfxPanel/issues/6) · [Contributor and agent guide](AGENTS.md)

sfxPanel is the administration panel for VI:MP community servers. This repository brings the web panel, in-game interface and server monitor together so contributors can test changes locally. It builds on [txAdmin](https://github.com/citizenfx/txAdmin).

[VI:MP](https://sfx.re/) · [Servers](https://sfx.re/servers) · [Docs](https://docs.sfx.re/) · [Server builds](https://docs.sfx.re/artifacts) · [Forum](https://forum.sfx.re/)

## Help build sfxPanel

[Choose a task](https://github.com/successorfx/sfxPanel/issues) · [Contribution guide](CONTRIBUTING.md) · [Client and SFXServer](https://github.com/successorfx/sfx)

| Work on | Start here | Check your change |
| --- | --- | --- |
| Server controls and layout | [Web panel](panel/src/layout/ServerSidebar/ServerSidebar.tsx) | `npm run build -w panel` |
| Notifications and in-game UI | [NUI state](nui/src/state/server.state.ts) | `npm run build -w nui` |
| Game detection and monitoring | [Lua](resource/shared.lua) and [TypeScript](resource_ts/tests/state.test.ts) | `npm run test -w resource_ts -- --run` |

### Check notification placement

Run `npm run test -w nui -- --run` after installing dependencies. These tests run
without the game or a local server. The menu accepts `top` or `bottom` followed by
a hyphen and `left`, `center` or `right`. Missing or malformed values, including
`top-left-extra`, use `top-center`.

### Run the resource tests

Use Node.js 22 with npm. From the repository root, run

```sh
npm ci --ignore-scripts
npm run test -w resource_ts -- --run
npm run typecheck -w resource_ts
```

These tests bundle the client and server resources with simulated natives. They need no game files, production accounts or live server. Both Lua and TypeScript map `gta6` to `vimp`. A VI:MP player must never be treated as a FiveM or RedM player.

### Build the interfaces

Create a local `.env` in the repository root. Set `TXDEV_FXSERVER_PATH` to the absolute path of a local test directory and `TXDEV_VITE_URL` to `http://localhost:40122`. Then run the panel or NUI build above. Keep the environment file and generated output out of your PR.

Public builds cover UI and resource development. For running a community server, use the [published server package](https://docs.sfx.re/artifacts). The production services are managed separately.

### Colabora en español

[Elige una tarea](https://github.com/successorfx/sfxPanel/issues), crea un fork y abre tu PR contra **`successorfx/sfxPanel` → `sfx/panel-base`**. Puedes mejorar el panel, las notificaciones o el monitor sin conectarte a producción. Incluye los pasos de prueba y, para cambios visuales, una captura con datos ficticios.

## Credits and license

Based on txAdmin by André Tabarra and contributors. See the [MIT license](LICENSE) for copyright and permission notices.

- ["Kick" button icons](https://www.flaticon.com/free-icon/users-avatar_8188385) made by __SeyfDesigner__ from [www.flaticon.com](https://www.flaticon.com)
- Warning Sounds ([1](https://freesound.org/people/Ultranova105/sounds/136756/)/[2](https://freesound.org/people/Ultranova105/sounds/136754/)) made by __Ultranova105__ are licensed under [CC 3.0 BY](http://creativecommons.org/licenses/by/3.0/)
- [Announcement Sound](https://freesound.org/people/IENBA/sounds/545495/) made by __IENBA__ is licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)
- [Message Sound](https://freesound.org/people/Divinux/sounds/198414/) made by __Divinux__ is licensed under [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/)
