# Contribute to sfxPanel

The VI:MP pre-alpha is open for contributions in English and Spanish.

For a scoped task, start at the [public roadmap](https://github.com/successorfx/sfxPanel/issues/6). Follow [AGENTS.md](AGENTS.md) for reservations, dependencies and PR evidence. For other work, follow the issue process below.

1. Choose an [open issue](https://github.com/successorfx/sfxPanel/issues) and comment with the change you intend to test. Open a proposal first for larger features.
2. Fork **successorfx/sfxPanel**. If GitHub shows an upstream fork, check the base repository and fetch **sfx/panel-base** from SuccessorFX before starting.
3. Create a topic branch from **sfx/panel-base**. Keep the change small enough to test independently.
4. Follow the [local checks](README.md) and add a regression case when fixing a bug. Describe any runtime checks you could not run.
5. Open a pull request with **successorfx/sfxPanel** as the base repository and **sfx/panel-base** as the base branch. Link the issue, describe the observed result and include the commands you ran. The SuccessorFX maintainer handles review and merging.

Use synthetic data and code you have permission to share. Leave game assets, binary distributions, account data, private patches, local configuration and full logs out of public issues and commits. Report sensitive problems privately to the project maintainers. Preserve upstream notices and the [applicable license](LICENSE).

## En español

Comenta en la tarea y confirma que tu PR apunta a **successorfx/sfxPanel** y a la rama **sfx/panel-base**. Indica qué cambiaste, cómo lo probaste y qué falta por comprobar. El mantenedor de SuccessorFX revisa y fusiona los cambios. Para colaborar basta con un fork personal.
