---
name: connector-test-upload
description: Execute, validate, build, and upload a Superhuman connector, or test it in Go. Use when checking connector behavior or preparing a version. Release only on explicit request.
---

# Validate and upload a connector

The SDK uses the `shp` CLI and an `index.ts` entry point.

## Local checks

From the plugin directory, confirm that `@superhuman/plugins-sdk` is installed before running a CLI command. If the SDK is missing, install it before continuing. Use `npx shp`. If `node_modules/.bin/shp` is missing, use `npx packs` for every command in this skill. If the SDK executable is missing, npm can resolve an unrelated package with the same name. Run the selected CLI with `<command> --help` to check the installed version’s arguments.

```sh
npx shp execute index.ts ExchangeRate USD EUR
npx shp validate index.ts
npx shp build index.ts --outputDir dist
```

Replace the example formula and arguments with the plugin's actual tool. Sync tables can also be executed locally. Execution can make real network requests and actions can change external data, so choose a read operation or a disposable test account unless the user has authorized the write.

For authenticated execution, have the user run `npx shp auth index.ts` and enter credentials at the prompt. Keep `.coda-credentials.json` out of version control. Do not read or print its contents. Local execution does not exercise Go's skill routing or indexing.

## Upload

Upload when the user requests it. Each upload creates a server version.

If registration is needed, have the user run `npx shp register` in their terminal and enter the token at the prompt. Do not accept tokens in chat or put them in command arguments. Keep `.coda.json` out of version control. Use `npx shp whoami` to check registration.

For a new listing, run `npx shp create index.ts --help`, then create it with the user's chosen name and description. For an existing listing, use the installed CLI's link command. Validate successfully before uploading.

```sh
npx shp upload index.ts --notes "Describe the change."
```

Only run `npx shp release` when the user explicitly asks to release. A release affects installed users. Upload authorization alone does not authorize release.

## Test in Go

Install the plugin from Go's plugin management UI, authenticate if needed, and ask a question that exercises its tools or indexed data. Inspect the plugin logs for the actual calls and returned errors. To try an unreleased upload, select the latest uploaded version in the plugin's settings if your account has access. A successful local run does not prove retrieval or routing in Go.

See the [CLI guide](https://docs.superhuman.com/packs/build/latest/development/cli/) and [version guide](https://docs.superhuman.com/packs/build/latest/development/versions/) for current upload, release, and version selection behavior.
