# Contributing to the Superhuman Plugins SDK

👍🎉 First off, thanks for taking the time to contribute! 🎉👍

Changes to the core SDK itself can only be made by Superhuman engineers, and they must be coordinated with changes to the Superhuman products. We do however welcome contributions to the [SDK documentation][docs], which can be done without access to or knowledge of the private codebase.


## Documentation changes

For small contributions, such fixing a typo or adding a clarifying sentence, you can directly submit a pull request to this repo. For larger changes, such as adding a new page or code sample, first make a post to the [Superhuman Community][community] with your intentions to get feedback from a Superhuman engineer. This helps ensure that you don't waste effort for a change which may not be approved.


### Style guide

When contributing to the documentation, please ensure your changes comply with the [style guide][style_guide]. Some elements of the style guide are enforced automatically using lint rules, but many others must be caught manually.


### Environment setup

While some documentation changes require only a single edit, others require building or validating your changes using the scripts in this repo's `Makefile`. This build system is designed to work on Unix-like command lines (Linux, Mac OSX, etc) and has a lot of dependencies.

The development and release tools require Node.js `^22.22.2 || ^24.15.0 || >=26.0.0`.
Use the version pinned in `.nvmrc`. On your own computer, install
[nvm](https://github.com/nvm-sh/nvm#installing-and-updating) and run the following
each time you open a terminal in the packs-sdk directory:

```sh
source setup-env.sh
```

Dependency installation uses pnpm 12.12.1, pinned in `package.json`.
`make bootstrap` installs that version locally and uses it to install dependencies.

An easy way to get setup is to use [Google Cloud Shell][cloud_shell], an hosted command-line environment and web IDE that comes with most of the dependencies already installed. You can launch Google Cloud Shell and clone this repo using the button below:

[![Open in Cloud Shell](https://gstatic.com/cloudssh/images/open-btn.svg)](https://shell.cloud.google.com/cloudshell/editor?cloudshell_git_repo=https://github.com/superhuman/plugins-sdk.git&cloudshell_workspace=.&cloudshell_open_in_editor=docs/index.md)

In Google Cloud Shell, also install `pipenv`:

```sh
pip install --user pipenv
export PATH=$HOME/.local/bin:$PATH
```

You can then install the other dependencies using the Makefile using the bootstrap script:

```sh
make bootstrap
```

### Preview documentation

You can preview your changes to the documentation locally by running the MkDocs preview server:

```sh
make view-docs
```

This will serve the documentation on localhost:8000. If you are using Google Cloud Shell, use the **Web Preview** icon at the top, changing the port to "8000", to view the documentation.


### Changes to reference docs

The reference documentation (under `docs/reference/sdk`) is automatically generated from the TypeScript definitions. Don't edit these markdown files directly, but instead make the change to the comment in the corresponding TypeScript file. Then to rebuild the markdown files run:

```sh
make docs
```


### Validating your changes

`dist/` is generated locally and ignored by Git. Run `make compile` before running tests or validating samples locally, or run a full build before opening a pull request:

```sh
make build
```

Commit any tracked generated files that change (such as `docs/reference/`, `bundles/thunk_bundle.js`, or `schemas/`).

Additionally, you should run the `lint` check to ensure that all of your changes meet our style rules:

```sh
make lint
```


## SDK changes

The following section includes information about how to contribute to the SDK itself, which is only done by Superhuman engineers.


### Feature documentation

Add documentation for a feature only after it is generally available. When developing a new feature, keep the PRs focused on SDK implementation and tests. Do not add or update feature documentation under `docs/` in those PRs, including generated reference pages. SDK features may be implemented and even released in the package before they are generally available to plugin developers; publishing documentation at that point advertises functionality developers cannot use.

All new SDK surface should be marked as @hidden initially, so it doesn't show up in the documentation. This annotation will later be removed when the feature is fully available. Alternatively, use @internal for SDK surface that is only ever intended to be used by Superhuman-created plugins.

Leave feature documentation to separate follow-up PRs led by DevRel, who coordinates publication with developer availability. An SDK package release alone does not establish that a feature is ready to document.


### Publishing Changes Process

`CHANGELOG.md` is for external developers installing and using the public SDK package. If a change has no notable effect on their experience, leave `CHANGELOG.md` unchanged.

**What to include:**

- Notable changes to the external developer experience, such as changes to the public SDK surface (exported TypeScript), the CLI, bug fixes, deprecations, or compatibility changes.
- Features whose `@hidden` annotation is being removed. Treat removing `@hidden` as the moment a feature goes live in the SDK and add its changelog entry in that change.

**What to omit:**

- Features added with `@hidden` (the default for new SDK surface) or `@internal`, even if their implementation ships in an SDK package release. The `Unreleased` heading holds upcoming consumer-facing changes, not features developers cannot use yet.
- Internal changes not relevant to external consumers, including refactors, documentation improvements, test changes, small package maintenance, and routine dependency or version bumps.

**Writing entries:**

- Keep entries brief, direct, and framed for the external developer using the SDK (usually one or two concise sentences).
- State what changed or is newly available and any action the developer needs to take. Avoid exhaustive detail, edge-case breakdowns, bare symbol names, or internal implementation summaries.

**Formatting and releases:**

- Add every new `CHANGELOG.md` entry only under `## [Unreleased]`, within an appropriate [Keep a Changelog][keepachangelog] category such as `### Added`, `### Changed`, `### Deprecated`, or `### Fixed`. Category headings belong inside `Unreleased`; standalone bullets directly beneath the release heading fail `make lint-changelog`. Never add new entries to a versioned release section.
- Only the release process moves `Unreleased` entries into a dated version section, updates `package.json`, and publishes to NPM. Run `make lint-changelog` before committing a changelog edit.


[docs]: https://docs.superhuman.com/packs/build
[community]: https://connect.superhuman.com/c/making-packs/15
[cloud_shell]: https://cloud.google.com/shell
[style_guide]: https://docs.superhuman.com/packs/build/latest/support/contributing/style/
[keepachangelog]: https://keepachangelog.com/en/1.0.0/
