import {DEFAULT_MANIFEST_FILE} from './helpers';
import {confirmOrFail} from './confirm';
import fs from 'fs-extra';
import {isTestCommand} from './helpers';
import path from 'path';
import {spawnProcess} from './helpers';

// The starter files come from documentation/samples/packs/templates, so they are type-checked and linted like the
// other samples. `make generated-documentation` copies them into documentation/generated/templates.json.
import templates from '../documentation/generated/templates.json';

const PluginsSdkPackageName = '@superhuman/plugins-sdk';
const LegacySdkPackageName = '@codahq/packs-sdk';

const GitIgnore = `.coda.json
.coda-credentials.json
`;

// Warn before clobbering an existing index.ts, since init writes the starter code over it.
function confirmPackOverwrite({yes, example}: {yes?: boolean; example: string}) {
  if (fs.existsSync(path.join(process.cwd(), DEFAULT_MANIFEST_FILE))) {
    confirmOrFail({
      yes,
      prompt: `A ${DEFAULT_MANIFEST_FILE} file already exists. Do you want to overwrite it? (y/N)?`,
      example,
    });
  }
}

async function getCliSdkVersion(): Promise<string> {
  // Since package.json isn't in dist, we grab it from the root directory instead.
  const packageJson = await import(isTestCommand() ? '../package.json' : '../../package.json');
  return packageJson.version as string;
}

// Installs the SDK when missing. A pinned version keeps a stale pre-agent SDK
// from shadowing the scaffold with `sdk.newAgent is not a function`.
async function ensurePluginsSdkInstalled(version: string) {
  if (spawnProcess(`npm list ${PluginsSdkPackageName} --depth=0`).status !== 0) {
    spawnProcess(`npm install --save ${PluginsSdkPackageName}@${version}`);
  }
}

async function ensureLegacySdkAliasInstalled() {
  const version = await getCliSdkVersion();
  const packageNames = [PluginsSdkPackageName, LegacySdkPackageName];
  const installed = spawnProcess(`npm list ${packageNames.join(' ')} --depth=0 --json --long`, {stdio: 'pipe'});
  const dependencies = installed.status === 0 ? JSON.parse(installed.stdout.toString()).dependencies : undefined;
  const pluginsSdk = dependencies?.[PluginsSdkPackageName];
  const legacyAlias = dependencies?.[LegacySdkPackageName];
  const hasPluginsSdk = pluginsSdk?.name === PluginsSdkPackageName && pluginsSdk.version === version;
  const hasLegacyAlias = legacyAlias?.name === PluginsSdkPackageName && legacyAlias.version === version;

  if (!hasPluginsSdk || !hasLegacyAlias) {
    // Skip audit here to avoid npm's crash on aliases in unnamed projects (npm/cli#6864).
    spawnProcess(
      `npm install --save-exact ${PluginsSdkPackageName}@${version} ` +
        `${LegacySdkPackageName}@npm:${PluginsSdkPackageName}@${version} --no-audit`,
    );
  }
}

function appendGitIgnore() {
  fs.appendFileSync(path.join(process.cwd(), '.gitignore'), GitIgnore);
}

interface InitArgs {
  yes?: boolean;
  agent?: boolean;
  legacySdkAlias?: boolean;
}

/** Installs the SDK and writes the starter file. Connectors and agents differ only in which template is written. */
export async function handleInit({yes, agent, legacySdkAlias}: InitArgs = {}) {
  confirmPackOverwrite({yes, example: `shp init${agent ? ' --agent' : ''} --yes`});

  if (legacySdkAlias) {
    await ensureLegacySdkAliasInstalled();
  } else {
    await ensurePluginsSdkInstalled(await getCliSdkVersion());
  }

  fs.writeFileSync(
    path.join(process.cwd(), DEFAULT_MANIFEST_FILE),
    agent ? templates['agent.ts'] : templates['connector.ts'],
  );
  appendGitIgnore();
}
