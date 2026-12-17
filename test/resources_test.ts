import {testHelper} from './test_helper';
import {AuthenticationType} from '../types';
import {ConnectionRequirement} from '../api_types';
import {DEFAULT_TIMER_STRATEGY} from '../cli/config_storage';
import type {FormulaDefinitionOptions} from '../api';
import {Limits} from '../testing/upload_validation';
import {MimeType} from '../resources';
import type {PackUpload} from '../compiled_types';
import type {PackVersionDefinition} from '../types';
import {ParameterType} from '../api_types';
import {ValueType} from '../schema';
import * as cliHelpers from '../cli/helpers';
import {compilePackMetadata} from '../helpers/metadata';
import {computeSha256} from '../helpers/crypto';
import {createFakePack} from './test_utils';
import {extractResourceArtifacts} from '../helpers/metadata';
import {fakeDefinitionToMetadata} from '../helpers/sample_utils';
import fs from 'fs';
import {handleUpload} from '../cli/upload';
import {makeDynamicSyncTable} from '../api';
import {makeFormula} from '../api';
import {makeObjectSchema} from '../schema';
import {makeParameter} from '../api';
import {makeResource} from '../resources';
import {makeSimpleAutocompleteMetadataFormula} from '../api';
import {makeSyncTable} from '../api';
import {newConnector} from '../builder';
import {newPack} from '../builder';
import os from 'os';
import path from 'path';
import sinon from 'sinon';
import {spawnSync} from 'child_process';
import {storePackId} from '../cli/config_storage';
import * as testingHelpers from '../testing/helpers';
import {validatePackResourceArtifacts} from '../testing/upload_validation';
import {validatePackVersionMetadata} from '../testing/upload_validation';

const VALID_HTML =
  '<!doctype html><html lang="en"><head><meta charset="utf-8"><title>Chart</title></head><body><h2>Pipeline</h2></body></html>';

function makeChartResource(overrides: Partial<Parameters<typeof makeResource>[0]> = {}) {
  return makeResource({
    name: 'PipelineChart',
    mimeType: MimeType.McpAppHtml,
    content: VALID_HTML,
    ...overrides,
  });
}

function makeStringFormula(name = 'Pipeline', resource = makeChartResource()) {
  return makeFormula({
    name,
    description: 'Returns a pipeline summary.',
    parameters: [],
    resultType: ValueType.String,
    execute: () => 'ok',
    ui: {resource},
  });
}

describe('formula UI resources', () => {
  describe('makeResource', () => {
    it('returns a frozen resource with name, mimeType, and content', () => {
      // Arrange
      const input = {
        name: 'PipelineChart',
        mimeType: MimeType.McpAppHtml,
        content: VALID_HTML,
      };

      // Act
      const resource = makeResource(input);

      // Assert
      assert.isTrue(Object.isFrozen(resource));
      assert.deepEqual(resource, {
        name: 'PipelineChart',
        mimeType: 'text/html;profile=mcp-app',
        content: VALID_HTML,
      });
    });
  });

  describe('public TypeScript declarations', () => {
    it('allows UI bindings on top-level formulas and rejects invalid resources or nested formula slots in dist and bundle', () => {
      // Arrange
      const checkEntry = (prefix: string, sdk: string) => `
        const ${prefix}chart: ${sdk}.ResourceDefinition = ${sdk}.makeResource({
          name: 'PipelineChart',
          mimeType: ${sdk}.MimeType.McpAppHtml,
          content: '<!doctype html><html><body>ok</body></html>',
        });

        const ${prefix}uiBinding: ${sdk}.FormulaUiDefinition = {resource: ${prefix}chart};
        void ${prefix}uiBinding;

        const ${prefix}wireDescriptor: ${sdk}.Resource = {
          key: ${prefix}chart.name,
          mimeType: ${prefix}chart.mimeType,
        };
        void ${prefix}wireDescriptor;

        const ${prefix}param = ${sdk}.makeParameter({
          type: ${sdk}.ParameterType.String,
          name: 'project',
          description: 'Project name',
        });

        const ${prefix}objectSchema = ${sdk}.makeObjectSchema({
          properties: {
            title: {type: ${sdk}.ValueType.String},
          },
        });

        const ${prefix}standaloneString = ${sdk}.makeFormula({
          name: 'StandaloneString',
          description: 'Standalone string formula',
          parameters: [${prefix}param],
          resultType: ${sdk}.ValueType.String,
          execute: ([project]) => project,
          ui: {resource: ${prefix}chart},
        });
        void ${prefix}standaloneString;

        const ${prefix}objectFormulaDef: ${sdk}.FormulaDefinitionOptions<
          [typeof ${prefix}param],
          ${sdk}.ValueType.Object,
          typeof ${prefix}objectSchema
        > = {
          name: 'ObjectFormula',
          description: 'Shared object formula definition',
          parameters: [${prefix}param],
          resultType: ${sdk}.ValueType.Object,
          schema: ${prefix}objectSchema,
          execute: ([project]) => ({title: project}),
        };

        const ${prefix}pack = ${sdk}.newPack();
        ${prefix}pack.addFormula({...${prefix}objectFormulaDef, ui: {resource: ${prefix}chart}});
        ${prefix}pack.addFormula({
          name: 'InlineFormula',
          description: 'Inline definition',
          parameters: [${prefix}param],
          resultType: ${sdk}.ValueType.String,
          execute: ([project]) => project,
          ui: {resource: ${prefix}chart},
        });

        // @ts-expect-error Unsupported MIME type literal is rejected.
        ${sdk}.makeResource({name: 'BadMime', mimeType: 'text/html', content: '<!doctype html>'});

        // @ts-expect-error content is required.
        ${sdk}.makeResource({name: 'MissingContent', mimeType: ${sdk}.MimeType.McpAppHtml});

        ${prefix}pack.addSyncTable({
          name: 'Rows',
          identityName: 'Row',
          schema: ${sdk}.makeObjectSchema({
            idProperty: 'id',
            displayProperty: 'name',
            properties: {
              id: {type: ${sdk}.ValueType.String},
              name: {type: ${sdk}.ValueType.String},
            },
          }),
          formula: {
            name: 'SyncRows',
            description: 'Sync rows',
            parameters: [],
            execute: async () => ({result: []}),
            // @ts-expect-error Sync table formulas do not accept UI resources.
            ui: {resource: ${prefix}chart},
          },
        });

        const ${prefix}autocomplete: ${sdk}.MetadataFormula = {
          ...${sdk}.makeSimpleAutocompleteMetadataFormula(['a']),
          // @ts-expect-error Metadata formulas do not accept UI resources.
          ui: {resource: ${prefix}chart},
        };
        void ${prefix}autocomplete;

        const ${prefix}autocompleteVar = {
          ...${sdk}.makeSimpleAutocompleteMetadataFormula(['a']),
          ui: {resource: ${prefix}chart},
        };
        ${sdk}.makeParameter({
          type: ${sdk}.ParameterType.String,
          name: 'choice',
          description: 'Choice',
          // @ts-expect-error Autocomplete rejects metadata formula variables carrying UI resources.
          autocomplete: ${prefix}autocompleteVar,
        });

        const ${prefix}syncFormulaVar = {
          name: 'SyncRowsVar',
          description: 'Sync rows',
          parameters: [],
          execute: async () => ({result: []}),
          ui: {resource: ${prefix}chart},
        };
        ${prefix}pack.addSyncTable({
          name: 'RowsVar',
          identityName: 'RowVar',
          schema: ${sdk}.makeObjectSchema({
            idProperty: 'id',
            displayProperty: 'name',
            properties: {
              id: {type: ${sdk}.ValueType.String},
              name: {type: ${sdk}.ValueType.String},
            },
          }),
          // @ts-expect-error Sync tables reject formula variables carrying UI resources.
          formula: ${prefix}syncFormulaVar,
        });

        const ${prefix}arrayFormulaWithUi = ${sdk}.makeFormula({
          name: 'PropertyOptionsWithUi',
          description: 'Array formula with UI',
          parameters: [],
          resultType: ${sdk}.ValueType.Array,
          items: {type: ${sdk}.ValueType.String},
          execute: () => ['a'],
          ui: {resource: ${prefix}chart},
        });
        // @ts-expect-error Property options formulas reject formula variables carrying UI resources.
        const ${prefix}propertyOptions: ${sdk}.PropertyOptionsMetadataFormula<${sdk}.StringSchema> = ${prefix}arrayFormulaWithUi;
        void ${prefix}propertyOptions;
      `;
      const consumerProgram = `
        import * as Root from '../dist';
        import * as Bundle from '../dist/bundle';
        ${checkEntry('r_', 'Root')}
        ${checkEntry('b_', 'Bundle')}
      `;

      // Act & Assert
      testHelper.checkConsumer(consumerProgram);
    });
  });

  describe('addFormula', () => {
    it('attaches ui without mutating a shared formula definition object', () => {
      // Arrange
      const pipelineChart = makeChartResource();
      const pipelineSchema = makeObjectSchema({
        properties: {title: {type: ValueType.String}},
      });
      const teamParam = makeParameter({type: ParameterType.String, name: 'team', description: 'Team'});
      const pipelineFormula: FormulaDefinitionOptions<[typeof teamParam], ValueType.Object, typeof pipelineSchema> = {
        name: 'Pipeline',
        description: 'Fetch pipeline',
        parameters: [teamParam],
        resultType: ValueType.Object,
        schema: pipelineSchema,
        execute: ([team]) => ({title: team}),
      };
      const formulaInput = {...pipelineFormula, ui: {resource: pipelineChart}};
      const pack = newPack();
      pack.setUserAuthentication({type: AuthenticationType.HeaderBearerToken});

      // Act
      pack.addFormula(formulaInput);

      // Assert
      assert.isUndefined(formulaInput.connectionRequirement);
      assert.deepEqual(formulaInput.ui, {resource: pipelineChart});
      assert.isUndefined(pipelineFormula.connectionRequirement);
      assert.isUndefined(pipelineFormula.ui);
      assert.equal(pack.formulas[0].connectionRequirement, ConnectionRequirement.Required);
      assert.deepEqual(pack.formulas[0].ui, {resource: pipelineChart});
    });
  });

  describe('compilePackMetadata', () => {
    it('emits resource descriptors and formula resourceKey without raw HTML content', async () => {
      // Arrange
      const pipelineChart = makeChartResource();
      const pack = newPack();
      pack.setVersion('1.0.0');
      pack.addNetworkDomain('example.com');
      pack.setUserAuthentication({type: AuthenticationType.HeaderBearerToken});
      pack.addFormula({
        name: 'Pipeline',
        description: 'Fetch pipeline',
        parameters: [],
        resultType: ValueType.String,
        execute: () => 'ok',
        ui: {resource: pipelineChart},
      });

      // Act
      const metadata = compilePackMetadata({...pack, version: '1.0.0'});
      const validated = await validatePackVersionMetadata(metadata, undefined);

      // Assert
      assert.deepEqual(metadata.resources, [{key: 'PipelineChart', mimeType: MimeType.McpAppHtml}]);
      assert.deepEqual(metadata.formulas[0].ui, {resourceKey: 'PipelineChart'});
      assert.notInclude(JSON.stringify(metadata), VALID_HTML);
      assert.notInclude(JSON.stringify(metadata), '"content"');
      assert.deepEqual(validated.resources, [{key: 'PipelineChart', mimeType: MimeType.McpAppHtml}]);
      assert.deepEqual(validated.formulas[0].ui, {resourceKey: 'PipelineChart'});
    });

    it('collapses a shared resource reference into one metadata entry', () => {
      // Arrange
      const shared = makeChartResource();
      const manifest: PackVersionDefinition = {
        version: '1',
        formulas: [makeStringFormula('First', shared), makeStringFormula('Second', shared)],
      };

      // Act
      const metadata = compilePackMetadata(manifest);

      // Assert
      assert.deepEqual(metadata.resources, [{key: 'PipelineChart', mimeType: MimeType.McpAppHtml}]);
      assert.deepEqual(
        metadata.formulas.map(f => f.ui),
        [{resourceKey: 'PipelineChart'}, {resourceKey: 'PipelineChart'}],
      );
    });

    it('keeps separate resource instances with the same name so validation rejects the duplicate', async () => {
      // Arrange
      const first = makeChartResource();
      const duplicate = makeChartResource();
      const manifest: PackVersionDefinition = {
        version: '1',
        formulaNamespace: 'Test',
        formulas: [makeStringFormula('First', first), makeStringFormula('Second', duplicate)],
      };

      // Act
      const metadata = compilePackMetadata(manifest);

      // Assert
      assert.equal(metadata.resources?.length, 2);
      const err = await testHelper.willBeRejected(validatePackVersionMetadata(metadata, undefined));
      assert.deepEqual(err.validationErrors, [
        {path: 'resources[1].key', message: 'Resource keys must be unique. Found duplicate key "PipelineChart".'},
      ]);
    });

    it('strips authoring ui from sync table namedPropertyOptions and dynamic propertyOptions', () => {
      // Arrange
      const resource = makeChartResource();
      const formulaWithUi = makeFormula({
        name: 'StatusOptions',
        description: 'Status options',
        parameters: [],
        resultType: ValueType.Array,
        items: {type: ValueType.String},
        execute: () => ['open'],
        ui: {resource},
      });
      const rowSchema = makeObjectSchema({
        idProperty: 'id',
        displayProperty: 'name',
        properties: {
          id: {type: ValueType.String},
          name: {type: ValueType.String},
        },
      });
      const syncTable = makeSyncTable({
        name: 'Rows',
        identityName: 'Row',
        schema: rowSchema,
        formula: {
          name: 'SyncRows',
          description: 'Sync rows',
          parameters: [],
          execute: async () => ({result: []}),
        },
      });
      syncTable.namedPropertyOptions = {status: formulaWithUi as any};

      const dynamicSyncTable = makeDynamicSyncTable({
        name: 'DynamicRows',
        identityName: 'DynamicRow',
        getName: async () => 'DynamicRows',
        getSchema: async () => rowSchema,
        getDisplayUrl: async () => 'https://example.com',
        formula: {
          name: 'SyncDynamicRows',
          description: 'Sync dynamic rows',
          parameters: [],
          execute: async () => ({result: []}),
        },
      });
      dynamicSyncTable.namedPropertyOptions = {status: formulaWithUi as any};
      dynamicSyncTable.propertyOptions = formulaWithUi as any;

      // Act
      const metadata = compilePackMetadata({version: '1', syncTables: [syncTable, dynamicSyncTable]});

      // Assert
      assert.notProperty(metadata, 'resources');
      assert.notInclude(JSON.stringify(metadata), VALID_HTML);
      assert.notProperty(metadata.syncTables[0].namedPropertyOptions?.status, 'ui');
      assert.notProperty(metadata.syncTables[1].namedPropertyOptions?.status, 'ui');
      assert.notProperty((metadata.syncTables[1] as typeof dynamicSyncTable).propertyOptions, 'ui');
    });

    it('omits resources and formula ui when no formula declares ui', () => {
      // Arrange
      const pack = newConnector();
      pack.addFormula({
        name: 'Plain',
        description: 'No UI',
        parameters: [],
        resultType: ValueType.String,
        execute: () => 'ok',
      });

      // Act
      const metadata = compilePackMetadata({...pack, version: '1'});

      // Assert
      assert.notProperty(metadata, 'resources');
      assert.notProperty(metadata.formulas[0], 'ui');
    });
  });

  describe('fakeDefinitionToMetadata', () => {
    it('emits resource descriptors and formula resourceKey without raw HTML content', () => {
      // Arrange
      const resource = makeChartResource();
      const manifest = createFakePack({formulas: [makeStringFormula('Chart', resource)]});

      // Act
      const metadata = fakeDefinitionToMetadata(manifest);

      // Assert
      assert.deepEqual(metadata.resources, [{key: 'PipelineChart', mimeType: MimeType.McpAppHtml}]);
      assert.deepEqual(metadata.formulas[0].ui, {resourceKey: 'PipelineChart'});
      assert.notInclude(JSON.stringify(metadata), VALID_HTML);
    });
  });

  describe('extractResourceArtifacts', () => {
    it('extracts one artifact when multiple formulas share a resource reference', () => {
      // Arrange
      const shared = makeChartResource();
      const manifest: PackVersionDefinition = {
        version: '1',
        formulas: [makeStringFormula('First', shared), makeStringFormula('Second', shared)],
      };

      // Act
      const artifacts = extractResourceArtifacts(manifest);

      // Assert
      assert.deepEqual(artifacts, [{resourceKey: 'PipelineChart', content: VALID_HTML}]);
    });

    it('returns an empty array for a pack without UI resources', () => {
      // Arrange
      const manifest: PackVersionDefinition = {
        version: '1',
        formulas: [
          makeFormula({
            name: 'Plain',
            description: 'Plain',
            parameters: [],
            resultType: ValueType.String,
            execute: () => 'ok',
          }),
        ],
      };

      // Act
      const artifacts = extractResourceArtifacts(manifest);

      // Assert
      assert.deepEqual(artifacts, []);
    });
  });

  describe('CLI validate and upload', () => {
    let root: string;
    const cliPath = path.resolve(__dirname, '../dist/cli/index.js');
    const sdkDistPath = path.resolve(__dirname, '../dist/index.js');

    beforeEach(() => {
      root = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), 'packs-ui-resource-cli-')));
    });

    afterEach(() => {
      fs.rmSync(root, {recursive: true, force: true});
    });

    function runCli(args: string[]) {
      return spawnSync(process.execPath, [cliPath, ...args], {
        cwd: root,
        encoding: 'utf8',
      });
    }

    function writeManifest(body: string) {
      const manifestFile = path.join(root, 'pack.ts');
      fs.writeFileSync(manifestFile, body);
      return manifestFile;
    }

    it('validates a pack with a formula UI resource', () => {
      // Arrange
      const manifestFile = writeManifest(`
        import * as sdk from ${JSON.stringify(sdkDistPath)};

        const pipelineFormula: sdk.FormulaDefinitionOptions<[], sdk.ValueType.String, sdk.Schema> = {
          name: 'Pipeline',
          description: 'Show pipeline',
          parameters: [],
          resultType: sdk.ValueType.String,
          execute: () => 'ok',
        };

        export const pipelineChart = sdk.makeResource({
          name: 'PipelineChart',
          mimeType: sdk.MimeType.McpAppHtml,
          content: ${JSON.stringify(VALID_HTML)},
        });

        export const pack = sdk.newPack();
        pack.setVersion('1.0.0');
        pack.addFormula({...pipelineFormula, ui: {resource: pipelineChart}});
      `);

      // Act
      const result = runCli(['validate', manifestFile, '--no-checkDeprecationWarnings']);

      // Assert
      assert.equal(result.status, 0, result.stderr || result.stdout);
      assert.include(result.stdout, 'valid');
    });

    it('exits 1 without a stack trace when validate encounters invalid HTML', () => {
      // Arrange
      const manifestFile = writeManifest(`
        import * as sdk from ${JSON.stringify(sdkDistPath)};

        export const broken = sdk.makeResource({
          name: 'BrokenChart',
          mimeType: sdk.MimeType.McpAppHtml,
          content: '<div>missing doctype</div>',
        });

        export const pack = sdk.newPack();
        pack.setVersion('1.0.0');
        pack.addFormula({
          name: 'Pipeline',
          description: 'Show pipeline',
          parameters: [],
          resultType: sdk.ValueType.String,
          execute: () => 'ok',
          ui: {resource: broken},
        });
      `);

      // Act
      const result = runCli(['validate', manifestFile, '--no-checkDeprecationWarnings']);
      const output = `${result.stdout}\n${result.stderr}`;

      // Assert
      assert.equal(result.status, 1);
      assert.include(output, 'resourceArtifacts[0].content');
      assert.notInclude(output, '    at ');
    });

    it('exits 1 without a stack trace when validate encounters conflicting resource names', () => {
      // Arrange
      const manifestFile = writeManifest(`
        import * as sdk from ${JSON.stringify(sdkDistPath)};

        const first = sdk.makeResource({
          name: 'PipelineChart',
          mimeType: sdk.MimeType.McpAppHtml,
          content: ${JSON.stringify(VALID_HTML)},
        });
        const second = sdk.makeResource({
          name: 'pipelinechart',
          mimeType: sdk.MimeType.McpAppHtml,
          content: ${JSON.stringify(VALID_HTML)},
        });

        export const pack = sdk.newPack();
        pack.setVersion('1.0.0');
        pack.addFormula({
          name: 'First',
          description: 'First',
          parameters: [],
          resultType: sdk.ValueType.String,
          execute: () => 'ok',
          ui: {resource: first},
        });
        pack.addFormula({
          name: 'Second',
          description: 'Second',
          parameters: [],
          resultType: sdk.ValueType.String,
          execute: () => 'ok',
          ui: {resource: second},
        });
      `);

      // Act
      const result = runCli(['validate', manifestFile, '--no-checkDeprecationWarnings']);
      const output = `${result.stdout}\n${result.stderr}`;

      // Assert
      assert.equal(result.status, 1);
      assert.include(output, 'resources[1].key');
      assert.notInclude(output, '    at ');
    });

    async function runUpload(manifestFile: string, {getNextPackVersion}: {getNextPackVersion?: sinon.SinonStub} = {}) {
      const endpoint = 'https://coda.io';
      storePackId(root, 123, endpoint);
      const buildDir = path.join(root, 'upload-build');
      const sandbox = sinon.createSandbox();
      try {
        sandbox.stub(cliHelpers, 'isTestCommand').returns(true);
        sandbox.stub(testingHelpers, 'print');
        sandbox.stub(testingHelpers, 'printAndExit').callsFake(message => {
          throw new Error(message);
        });
        const registerPackVersion = sandbox.stub().resolves({
          uploadUrl: 'https://upload.example/pack',
          headers: {'x-test': '1'},
        });
        const packVersionUploadComplete = sandbox.stub().resolves({});
        sandbox.stub(cliHelpers, 'createCodaClient').returns({
          ...(getNextPackVersion ? {getNextPackVersion} : {}),
          registerPackVersion,
          packVersionUploadComplete,
        } as any);
        const fetchStub = sandbox.stub(global, 'fetch').resolves(new Response());
        sandbox.stub(console, 'info');

        await handleUpload({
          manifestFile,
          apiEndpoint: endpoint,
          apiToken: 'test-token',
          intermediateOutputDirectory: buildDir,
          timerStrategy: DEFAULT_TIMER_STRATEGY,
        } as Parameters<typeof handleUpload>[0]);

        const rawPayload = fetchStub.firstCall.args[1]!.body as string;
        return {
          buildDir,
          fetchStub,
          packVersionUploadComplete,
          payload: JSON.parse(rawPayload) as PackUpload,
          rawPayload,
          registerPackVersion,
        };
      } finally {
        sandbox.restore();
      }
    }

    it('uploads deduplicated UI resource artifacts with matching bundle hash', async () => {
      // Arrange
      const utf8Html =
        '<!doctype html><html lang="en"><head><meta charset="utf-8"><title>Chart</title></head>' +
        '<body><script>window.app = "føø";</script></body></html>';
      const manifestFile = writeManifest(`
        import * as sdk from ${JSON.stringify(sdkDistPath)};

        export const pipelineChart = sdk.makeResource({
          name: 'PipelineChart',
          mimeType: sdk.MimeType.McpAppHtml,
          content: ${JSON.stringify(utf8Html)},
        });

        export const pack = sdk.newPack();
        pack.setVersion('1.0.0');
        pack.addFormula({
          name: 'First',
          description: 'First formula',
          parameters: [],
          resultType: sdk.ValueType.String,
          execute: () => 'ok',
          ui: {resource: pipelineChart},
        });
        pack.addFormula({
          name: 'Second',
          description: 'Second formula',
          parameters: [],
          resultType: sdk.ValueType.String,
          execute: () => 'ok',
          ui: {resource: pipelineChart},
        });
      `);

      // Act
      const {buildDir, packVersionUploadComplete, payload, rawPayload, registerPackVersion} =
        await runUpload(manifestFile);

      // Assert
      assert.deepEqual(payload.metadata.resources, [{key: 'PipelineChart', mimeType: MimeType.McpAppHtml}]);
      assert.deepEqual(
        payload.metadata.formulas.map(formula => formula.ui),
        [{resourceKey: 'PipelineChart'}, {resourceKey: 'PipelineChart'}],
      );
      assert.notInclude(JSON.stringify(payload.metadata), JSON.stringify(utf8Html));
      assert.deepEqual(payload.resourceArtifacts, [{resourceKey: 'PipelineChart', content: utf8Html}]);
      assert.deepEqual(
        validatePackResourceArtifacts(payload.metadata, payload.resourceArtifacts, {
          maxResourceBytes: Limits.MaxResourceBytes,
          maxResourceCount: Limits.MaxResourceCount,
        }),
        payload.resourceArtifacts,
      );
      sinon.assert.calledOnceWithMatch(registerPackVersion, 123, '1.0.0', {}, {bundleHash: computeSha256(rawPayload)});
      sinon.assert.calledOnceWithMatch(packVersionUploadComplete, 123, '1.0.0');
      assert.isFalse(fs.existsSync(buildDir));
    });

    it('uploads UI resource artifacts when pack version is generated by the server', async () => {
      // Arrange
      const manifestFile = writeManifest(`
        import * as sdk from ${JSON.stringify(sdkDistPath)};

        export const pipelineChart = sdk.makeResource({
          name: 'PipelineChart',
          mimeType: sdk.MimeType.McpAppHtml,
          content: ${JSON.stringify(VALID_HTML)},
        });

        export const pack = sdk.newPack();
        pack.addFormula({
          name: 'Pipeline',
          description: 'Show pipeline',
          parameters: [],
          resultType: sdk.ValueType.String,
          execute: () => 'ok',
          ui: {resource: pipelineChart},
        });
      `);
      const getNextPackVersion = sinon.stub().resolves({nextVersion: '1'});

      // Act
      const {packVersionUploadComplete, payload, registerPackVersion} = await runUpload(manifestFile, {
        getNextPackVersion,
      });

      // Assert
      sinon.assert.calledOnce(getNextPackVersion);
      const proposedMetadata = JSON.parse(getNextPackVersion.firstCall.args[2].proposedMetadata);
      assert.deepEqual(proposedMetadata.resources, [{key: 'PipelineChart', mimeType: MimeType.McpAppHtml}]);
      assert.deepEqual(proposedMetadata.formulas[0].ui, {resourceKey: 'PipelineChart'});
      assert.notInclude(JSON.stringify(proposedMetadata), JSON.stringify(VALID_HTML));
      assert.equal(payload.metadata.version, '1');
      assert.deepEqual(payload.resourceArtifacts, [{resourceKey: 'PipelineChart', content: VALID_HTML}]);
      sinon.assert.calledOnceWithMatch(registerPackVersion, 123, '1');
      sinon.assert.calledOnceWithMatch(packVersionUploadComplete, 123, '1');
    });

    it('uploads an empty resourceArtifacts list for formula-only packs', async () => {
      // Arrange
      const manifestFile = writeManifest(`
        import * as sdk from ${JSON.stringify(sdkDistPath)};

        export const pack = sdk.newPack();
        pack.setVersion('1.0.0');
        pack.addFormula({
          name: 'Plain',
          description: 'Plain formula',
          parameters: [],
          resultType: sdk.ValueType.String,
          execute: () => 'ok',
        });
      `);

      // Act
      const {payload} = await runUpload(manifestFile);

      // Assert
      assert.deepEqual(payload.resourceArtifacts, []);
      assert.notProperty(payload.metadata, 'resources');
    });

    it('rejects upload payloads exceeding the upload size limit before registering', async () => {
      // Arrange: a single resource under MaxResourceBytes expands past MaxUploadPayloadBytes once serialized
      // across bundle, sourceMap, and resourceArtifacts.
      const endpoint = 'https://coda.io';
      storePackId(root, 123, endpoint);
      const largeHtml = `<!doctype html><html><body><p>${'é'.repeat(250 * 1024)}</p></body></html>`;
      const manifestFile = writeManifest(`
        import * as sdk from ${JSON.stringify(sdkDistPath)};

        export const pipelineChart = sdk.makeResource({
          name: 'PipelineChart',
          mimeType: sdk.MimeType.McpAppHtml,
          content: ${JSON.stringify(largeHtml)},
        });

        export const pack = sdk.newPack();
        pack.setVersion('1.0.0');
        pack.addFormula({
          name: 'Pipeline',
          description: 'Show pipeline',
          parameters: [],
          resultType: sdk.ValueType.String,
          execute: () => 'ok',
          ui: {resource: pipelineChart},
        });
      `);
      const buildDir = path.join(root, 'upload-oversized-build');
      const sandbox = sinon.createSandbox();
      try {
        sandbox.stub(cliHelpers, 'isTestCommand').returns(true);
        sandbox.stub(Limits, 'MaxUploadPayloadBytes').value(1024 * 1024);
        sandbox.stub(testingHelpers, 'print');
        sandbox.stub(testingHelpers, 'printAndExit').callsFake(message => {
          throw new Error(message);
        });
        const registerPackVersion = sandbox.stub();
        sandbox.stub(cliHelpers, 'createCodaClient').returns({
          registerPackVersion,
          packVersionUploadComplete: sandbox.stub(),
        } as any);
        const fetchStub = sandbox.stub(global, 'fetch');
        sandbox.stub(console, 'info');

        // Act
        const err = await testHelper.willBeRejected(
          handleUpload({
            manifestFile,
            apiEndpoint: endpoint,
            apiToken: 'test-token',
            intermediateOutputDirectory: buildDir,
            timerStrategy: DEFAULT_TIMER_STRATEGY,
          } as Parameters<typeof handleUpload>[0]),
        );

        // Assert
        assert.include(err.message, 'exceeds the 1 MiB upload limit.');
        sinon.assert.notCalled(registerPackVersion);
        sinon.assert.notCalled(fetchStub);
        assert.isFalse(fs.existsSync(buildDir));
      } finally {
        sandbox.restore();
      }
    });

    it('rejects invalid UI resource HTML locally during upload before network calls', () => {
      // Arrange
      const endpoint = 'https://127.0.0.1:1';
      storePackId(root, 123, endpoint);
      const manifestFile = writeManifest(`
        import * as sdk from ${JSON.stringify(sdkDistPath)};

        export const broken = sdk.makeResource({
          name: 'BrokenChart',
          mimeType: sdk.MimeType.McpAppHtml,
          content: '<div>missing doctype</div>',
        });

        export const pack = sdk.newPack();
        pack.setVersion('1.0.0');
        pack.addFormula({
          name: 'Pipeline',
          description: 'Show pipeline',
          parameters: [],
          resultType: sdk.ValueType.String,
          execute: () => 'ok',
          ui: {resource: broken},
        });
      `);
      const buildDir = path.join(root, 'upload-build');

      // Act
      const result = runCli([
        'upload',
        manifestFile,
        `--apiEndpoint=${endpoint}`,
        '--apiToken=test-token',
        '--intermediateOutputDirectory',
        buildDir,
      ]);
      const output = `${result.stdout}\n${result.stderr}`;

      // Assert
      assert.equal(result.status, 1);
      assert.include(output, 'resourceArtifacts[0].content');
      assert.notInclude(output, 'ECONNREFUSED');
      assert.notInclude(output, '    at ');
    });

    const nestedUiCliCases = [
      {
        name: 'parameter autocomplete',
        expectedPath: 'formulas[0].parameters[0].autocomplete.ui',
        setup: `
          const choiceParam = sdk.makeParameter({
            type: sdk.ParameterType.String,
            name: 'choice',
            description: 'Choice',
            autocomplete: metadataFormulaWithUi as any,
          });
          pack.addFormula({
            name: 'Plain',
            description: 'Plain',
            parameters: [choiceParam],
            resultType: sdk.ValueType.String,
            execute: ([choice]) => choice,
          });
        `,
      },
      {
        name: 'system auth',
        expectedPath: 'systemConnectionAuthentication.getConnectionName.ui',
        setup: `
          pack.addNetworkDomain('example.com');
          pack.setSystemAuthentication({
            type: sdk.AuthenticationType.HeaderBearerToken,
            getConnectionName: metadataFormulaWithUi as any,
          });
        `,
      },
      {
        name: 'admin auth',
        expectedPath: 'adminAuthentications[0].authentication.getConnectionName.ui',
        setup: `
          pack.addNetworkDomain('example.com');
          pack.addAdminAuthentication({
            name: 'AdminAuth',
            displayName: 'Admin Auth',
            description: 'Admin auth',
            authentication: {
              type: sdk.AuthenticationType.HeaderBearerToken,
              getConnectionName: metadataFormulaWithUi as any,
            },
          });
        `,
      },
    ];

    for (const {name, expectedPath, setup} of nestedUiCliCases) {
      it(`rejects validate and blocks upload when ${name} carries a UI resource via variable`, () => {
        // Arrange
        const endpoint = 'https://127.0.0.1:1';
        storePackId(root, 123, endpoint);
        const manifestFile = writeManifest(`
          import * as sdk from ${JSON.stringify(sdkDistPath)};

          const chart = sdk.makeResource({
            name: 'PipelineChart',
            mimeType: sdk.MimeType.McpAppHtml,
            content: ${JSON.stringify(VALID_HTML)},
          });
          const metadataFormulaWithUi = {
            ...sdk.makeSimpleAutocompleteMetadataFormula(['a']),
            ui: {resource: chart},
          };

          export const pack = sdk.newPack();
          pack.setVersion('1.0.0');
          ${setup}
        `);
        const buildDir = path.join(root, 'upload-nested-ui-build');

        // Act
        const validateResult = runCli(['validate', manifestFile, '--no-checkDeprecationWarnings']);
        const validateOutput = `${validateResult.stdout}\n${validateResult.stderr}`;
        const uploadResult = runCli([
          'upload',
          manifestFile,
          `--apiEndpoint=${endpoint}`,
          '--apiToken=test-token',
          '--intermediateOutputDirectory',
          buildDir,
        ]);
        const uploadOutput = `${uploadResult.stdout}\n${uploadResult.stderr}`;

        // Assert
        assert.equal(validateResult.status, 1);
        assert.include(validateOutput, expectedPath);
        assert.include(validateOutput, 'UI resources are only supported on top-level formulas.');
        assert.equal(uploadResult.status, 1);
        assert.include(uploadOutput, expectedPath);
        assert.include(uploadOutput, 'UI resources are only supported on top-level formulas.');
        assert.notInclude(uploadOutput, 'ECONNREFUSED');
      });
    }
  });

  describe('nested formula UI validation', () => {
    it('rejects UI resources on autocomplete, sync getters, sync validateParameters, and auth metadata formulas', async () => {
      // Arrange
      const resource = makeChartResource();
      const metadataFormulaWithUi = {
        ...makeSimpleAutocompleteMetadataFormula(['a']),
        ui: {resource},
      };
      const rowSchema = makeObjectSchema({
        idProperty: 'id',
        displayProperty: 'name',
        properties: {
          id: {type: ValueType.String},
          name: {type: ValueType.String},
        },
      });
      const paramWithUi = makeParameter({
        type: ParameterType.String,
        name: 'choice',
        description: 'Choice',
        autocomplete: metadataFormulaWithUi as any,
      });
      const formula = makeFormula({
        name: 'Plain',
        description: 'Plain',
        parameters: [paramWithUi],
        resultType: ValueType.String,
        execute: ([choice]) => choice,
      });
      const syncTable = makeSyncTable({
        name: 'Rows',
        identityName: 'Row',
        schema: rowSchema,
        formula: {
          name: 'SyncRows',
          description: 'Sync rows',
          parameters: [],
          execute: async () => ({result: []}),
          validateParameters: metadataFormulaWithUi as any,
          ui: {resource},
        } as any,
      });
      const pack = newPack();
      pack.setVersion('1.0.0');
      pack.addNetworkDomain('example.com');
      pack.setUserAuthentication({
        type: AuthenticationType.HeaderBearerToken,
        getConnectionName: metadataFormulaWithUi as any,
      });
      const metadata = compilePackMetadata({
        ...pack,
        version: '1.0.0',
        formulaNamespace: 'Test',
        formulas: [formula],
        syncTables: [syncTable],
      });

      // Act
      const err = await testHelper.willBeRejected(validatePackVersionMetadata(metadata, undefined));

      // Assert
      const errorPaths = (err.validationErrors as Array<{path: string; message: string}>).map(
        e => `${e.path}: ${e.message}`,
      );
      assert.include(
        errorPaths,
        'formulas[0].parameters[0].autocomplete.ui: UI resources are only supported on top-level formulas.',
      );
      assert.include(errorPaths, 'syncTables[0].getter.ui: UI resources are only supported on top-level formulas.');
      assert.include(
        errorPaths,
        'syncTables[0].getter.validateParameters.ui: UI resources are only supported on top-level formulas.',
      );
      assert.include(
        errorPaths,
        'defaultAuthentication.getConnectionName.ui: UI resources are only supported on top-level formulas.',
      );
    });
  });
});
