# echo-valley Releases

Public binary release distribution hub for `echo-valley` projects.

All release assets hosted here are publicly accessible without GitHub authentication, while source repositories remain private.

## Projects

| Project | Directory | Latest Version | Direct Download | Changelog |
| --- | --- | --- | --- | --- |
| **NRouter** | [`nrouter/`](nrouter/README.md) | `v0.1.10-merlin` | [`nrouter-latest`](https://github.com/echo-valley/releases/releases/tag/nrouter-latest) | [`nrouter/CHANGELOG.md`](nrouter/CHANGELOG.md) |
| **Twinrift** | [`twinrift/`](twinrift/README.md) | `v1.0.0` | [`twinrift-latest`](https://github.com/echo-valley/releases/releases/tag/twinrift-latest) | [`twinrift/CHANGELOG.md`](twinrift/CHANGELOG.md) |

## Download URL Conventions

- **Permanent rolling link (always points to the latest release)**:
  ```text
  https://github.com/echo-valley/releases/releases/download/<project>-latest/<asset>
  ```
- **Immutable versioned archive**:
  ```text
  https://github.com/echo-valley/releases/releases/download/<project>-<version>/<asset>
  ```
- **Machine-readable metadata**:
  ```text
  https://raw.githubusercontent.com/echo-valley/releases/main/<project>/latest.json
  ```

## Onboarding a New Project

1. Create a `<project>/` directory containing only lightweight metadata and documentation (never commit binary archives to Git):
   - `<project>/README.md` — download links and quick installation guide
   - `<project>/latest.json` — machine-readable release metadata and SHA-256 checksums
   - `<project>/SHA256SUMS` — checksum file for the latest release
   - `<project>/CHANGELOG.md` — chronological release notes
2. Publish GitHub Releases using project-scoped tags:
   - Immutable archive tag: `<project>-<version>`
   - Rolling direct-link tag: `<project>-latest`
3. Add the project to the summary table above.
