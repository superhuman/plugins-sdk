import {testHelper} from './test_helper';
import type {AgentDefinitionBuilder} from '../builder';
import type {AgentRoutineDefinition} from '../types';
import {AuthenticationType} from '../types';
import {BaseDefinitionBuilder} from '../builder';
import {ConnectionRequirement} from '../api_types';
import {ConnectorDefinitionBuilder} from '../builder';
import type {DefaultTriggerDefinition} from '../types';
import {DefaultTriggerKind} from '../types';
import type {DynamicSyncTableDef} from '../api';
import type {DynamicSyncTableOptions} from '../api';
import {EventTriggerType} from '../types';
import type {ExternalPackVersionMetadata} from '../compiled_types';
import {FilterOperator} from '../types';
import type {GenericObjectSchema} from '../schema';
import {KnowledgeToolSourceType} from '../types';
import type {MailEventFilters} from '../types';
import type {MailEventTriggerDefinition} from '../types';
import type {MailEventTriggerMetadata} from '../types';
import {MailEventType} from '../types';
import {MailFilterField} from '../types';
import type {MetadataFormulaDef} from '../api';
import {NotetakerEventType} from '../types';
import type {ObjectFormulaDef} from '../api';
import type {ObjectSchema} from '../schema';
import {PackDefinitionBuilder} from '../builder';
import type {PackVersionDefinition} from '../types';
import type {PackVersionMetadata} from '../compiled_types';
import type {ParamDefs} from '../api_types';
import {ParameterType} from '../api_types';
import {PostSetupType} from '..';
import type {Skill} from '../types';
import {SlackEventType} from '../types';
import type {StringPackFormula} from '../api';
import {SuggestionProviderType} from '../types';
import type {SyncTableOptions} from '../api';
import {ToolType} from '../types';
import {ValueHintType} from '..';
import {ValueType} from '../schema';
import {assertCondition} from '..';
import {compilePackMetadata} from '../helpers/metadata';
import {makeMetadataFormula} from '../api';
import {makeObjectSchema} from '../schema';
import {makeParameter} from '../api';
import {makeSchema} from '../schema';
import {newAgent} from '../builder';
import {newPack} from '../builder';
import {normalizePackMetadataIdentities} from '../helpers/metadata';
import {validatePackVersionMetadata} from '../testing/upload_validation';

describe('Builder', () => {
  it('resolves supplied identity IDs and leaves missing IDs available for host injection', () => {
    for (const [identity, expected] of [
      [{packId: 42}, {connectorId: 42, packId: 42}],
      [{connectorId: 42}, {connectorId: 42, packId: 42}],
      [
        {connectorId: 42, packId: 'ignored'},
        {connectorId: 42, packId: 42},
      ],
      [
        {connectorId: null, packId: 42},
        {connectorId: 42, packId: 42},
      ],
      [
        {connectorId: undefined, packId: 42},
        {connectorId: 42, packId: 42},
      ],
      [
        {connectorId: 0, packId: 7},
        {connectorId: 0, packId: 0},
      ],
      [{}, {}],
    ]) {
      const metadata = compilePackMetadata({
        formulas: [{schema: {type: ValueType.Object, identity: {name: 'Other', ...identity}, properties: {}}}],
      } as unknown as PackVersionDefinition);
      assert.deepEqual<unknown>((metadata.formulas[0].schema as GenericObjectSchema).identity, {
        name: 'Other',
        ...expected,
      });
    }
  });

  it('hydrates legacy external metadata without adding missing component lists', () => {
    const metadata: ExternalPackVersionMetadata = {
      version: '1.0.0',
      authentication: {type: AuthenticationType.None, requiresEndpointUrl: false},
    };
    assert.deepEqual(normalizePackMetadataIdentities(metadata), metadata);
  });

  it('hydrates historical namespace-keyed formulas without changing their stored shape', () => {
    const legacyMetadata = {
      version: '1.0.0',
      formulas: {
        Legacy: [{schema: {type: ValueType.Object, identity: {name: 'Other', packId: 42}, properties: {}}}],
      },
    };
    const before = JSON.stringify(legacyMetadata);
    const hydrated = normalizePackMetadataIdentities(legacyMetadata as unknown as PackVersionMetadata);
    assert.deepEqual<unknown>(hydrated, {
      version: '1.0.0',
      formulas: {
        Legacy: [
          {schema: {type: ValueType.Object, identity: {name: 'Other', packId: 42, connectorId: 42}, properties: {}}},
        ],
      },
    });
    assert.equal(JSON.stringify(legacyMetadata), before);
  });

  it('hydrates stored sync tables without adding a missing schema', () => {
    const legacyMetadata = {version: '1.0.0', syncTables: [{name: 'Legacy', getter: {name: 'SyncLegacy'}}]};
    const hydrated = normalizePackMetadataIdentities(legacyMetadata as unknown as PackVersionMetadata);
    assert.deepEqual<unknown>(hydrated, legacyMetadata);
  });

  it('compiles identity aliases without rewriting raw schema keys or inputs', () => {
    const schema = {
      type: ValueType.Object,
      identity: {name: 'Root', packId: 7, connectorId: 42},
      properties: {
        original_name: {
          type: ValueType.Array,
          items: {
            type: ValueType.Object,
            identity: {name: 'Nested', packId: 8},
            originalKey: 'original name',
            properties: {},
          },
        },
      },
    };
    const manifest = {
      version: '1.0.0',
      formulas: [{name: 'Raw', schema}],
      syncTables: [
        {
          name: 'Rows',
          schema,
          getter: {schema},
          getSchema: {schema},
          namedPropertyOptions: {other: {schema: {type: ValueType.Array, items: schema}}},
        },
      ],
    } as unknown as PackVersionDefinition;
    const before = JSON.stringify(manifest);
    const metadata = compilePackMetadata(manifest);
    for (const output of [
      metadata.formulas[0].schema,
      metadata.syncTables[0].schema,
      metadata.syncTables[0].getter.schema,
      metadata.syncTables[0].getSchema!.schema,
      metadata.syncTables[0].namedPropertyOptions!.other.schema!.items,
    ]) {
      assert.deepEqual(output, {
        ...schema,
        identity: {name: 'Root', packId: 42, connectorId: 42},
        properties: {
          original_name: {
            ...schema.properties.original_name,
            items: {
              ...schema.properties.original_name.items,
              identity: {name: 'Nested', packId: 8, connectorId: 8},
            },
          },
        },
      });
    }
    assert.equal(JSON.stringify(manifest), before);
  });

  let pack: PackDefinitionBuilder;
  const dummyObjectSchema = makeObjectSchema({
    type: ValueType.Object,
    id: 'foo',
    primary: 'foo',
    identity: {name: 'Identity'},
    properties: {
      foo: {type: ValueType.String},
    },
  });

  beforeEach(() => {
    pack = newPack();
  });

  describe('suggestion provider metadata', () => {
    it('round-trips canonical metadata without formula normalization', async () => {
      pack.setVersion('1.0.0');
      pack.addNetworkDomain('example.com');
      pack.addSuggestionProvider({
        type: SuggestionProviderType.Endpoint,
        name: 'CheckFeedback',
        endpointUrl: 'https://api.example.com/check',
      });
      const metadata = await validatePackVersionMetadata(compilePackMetadata({...pack, version: '1.0.0'}), undefined);
      assert.deepEqual(metadata.suggestionProviders, pack.suggestionProviders);
      assert.deepEqual(newPack(pack).suggestionProviders, pack.suggestionProviders);
      assert.deepEqual(metadata.formulas, []);
    });
  });

  function addDummyFormula(
    pack_: PackDefinitionBuilder,
    {connectionRequirement, parameters}: {connectionRequirement?: ConnectionRequirement; parameters?: ParamDefs} = {},
  ) {
    pack_.addFormula({
      resultType: ValueType.String,
      name: 'Foo',
      description: '',
      connectionRequirement,
      parameters: parameters || [],
      execute: () => '',
    });
  }

  function addDummySyncTable(
    pack_: PackDefinitionBuilder,
    {
      connectionRequirement,
      parameters,
      schema,
    }: {
      connectionRequirement?: ConnectionRequirement;
      parameters?: ParamDefs;
      schema?: ObjectSchema<string, string>;
    } = {},
  ) {
    pack_.addSyncTable({
      name: 'Foos',
      identityName: 'Foo',
      connectionRequirement,
      schema: makeObjectSchema(
        schema ?? {
          type: ValueType.Object,
          id: 'foo',
          primary: 'foo',
          properties: {foo: {type: ValueType.String}},
        },
      ),
      formula: {
        name: 'Ignored',
        description: '',
        parameters: parameters || [],
        execute: async () => {
          return {result: []};
        },
        maxUpdateBatchSize: 10,
      },
    });
  }

  function addDummyDynamicSyncTable(
    pack_: PackDefinitionBuilder,
    {
      connectionRequirement,
      getName,
      identityName,
      getSchema,
      getDisplayUrl,
      listDynamicUrls,
      searchDynamicUrls,
    }: {
      connectionRequirement?: ConnectionRequirement;
      getName: MetadataFormulaDef;
      identityName: string;
      getSchema: MetadataFormulaDef;
      getDisplayUrl: MetadataFormulaDef;
      listDynamicUrls: MetadataFormulaDef;
      searchDynamicUrls: MetadataFormulaDef;
    },
  ) {
    pack_.addDynamicSyncTable({
      name: 'Foos',
      identityName,
      connectionRequirement,
      getName,
      getSchema,
      getDisplayUrl,
      listDynamicUrls,
      searchDynamicUrls,
      formula: {
        name: 'Ignored',
        description: '',
        parameters: [],
        execute: async () => {
          return {result: []};
        },
      },
    });
  }

  describe('typing works', () => {
    it('oauth2', () => {
      pack.setUserAuthentication({
        type: AuthenticationType.OAuth2,
        authorizationUrl: 'auth-url',
        tokenUrl: 'token-url',
      });
    });

    it('query param, system auth', () => {
      pack.setSystemAuthentication({
        type: AuthenticationType.QueryParamToken,
        paramName: 'param',
      });
    });
  });

  describe('default connection requirement', () => {
    it('works for formula', () => {
      pack.setUserAuthentication({type: AuthenticationType.HeaderBearerToken});
      addDummyFormula(pack);
      assert.equal(pack.formulas[0].connectionRequirement, ConnectionRequirement.Required);
    });

    it('works for formula after the fact', () => {
      pack.addFormula({
        resultType: ValueType.String,
        name: 'Foo',
        description: '',
        parameters: [],
        execute: () => '',
      });
      pack.setUserAuthentication({type: AuthenticationType.HeaderBearerToken});
      assert.equal(pack.formulas[0].connectionRequirement, ConnectionRequirement.Required);
    });

    it('works for formula with alternate default', () => {
      pack.setUserAuthentication({
        type: AuthenticationType.HeaderBearerToken,
        defaultConnectionRequirement: ConnectionRequirement.None,
      });
      addDummyFormula(pack);
      assert.equal(pack.formulas[0].connectionRequirement, ConnectionRequirement.None);
    });

    it('works for formula with alternate default after the fact', () => {
      addDummyFormula(pack);
      pack.setUserAuthentication({
        type: AuthenticationType.HeaderBearerToken,
        defaultConnectionRequirement: ConnectionRequirement.Optional,
      });
      assert.equal(pack.formulas[0].connectionRequirement, ConnectionRequirement.Optional);
    });

    it('does not override manually set value for formula', () => {
      pack.setUserAuthentication({type: AuthenticationType.HeaderBearerToken});
      addDummyFormula(pack, {connectionRequirement: ConnectionRequirement.None});
      assert.equal(pack.formulas[0].connectionRequirement, ConnectionRequirement.None);
    });

    it('works for formula autocomplete', () => {
      pack.setUserAuthentication({type: AuthenticationType.HeaderBearerToken});
      addDummyFormula(pack, {
        parameters: [
          makeParameter({type: ParameterType.String, name: 'p', description: '', autocomplete: ['foo', 'bar']}),
        ],
      });
      assert.equal(pack.formulas[0].parameters[0]?.autocomplete?.connectionRequirement, ConnectionRequirement.Required);
    });

    it('works for formula autocomplete after the fact', () => {
      addDummyFormula(pack, {
        parameters: [
          makeParameter({type: ParameterType.String, name: 'p', description: '', autocomplete: ['foo', 'bar']}),
        ],
      });
      pack.setUserAuthentication({type: AuthenticationType.HeaderBearerToken});
      assert.equal(pack.formulas[0].parameters[0]?.autocomplete?.connectionRequirement, ConnectionRequirement.Required);
    });

    it('works for sync table', () => {
      pack.setUserAuthentication({type: AuthenticationType.HeaderBearerToken});
      addDummySyncTable(pack);
      assert.equal(pack.syncTables[0].getter.connectionRequirement, ConnectionRequirement.Required);
    });

    it('works for sync table after the fact', () => {
      addDummySyncTable(pack);
      pack.setUserAuthentication({type: AuthenticationType.HeaderBearerToken});
      assert.equal(pack.syncTables[0].getter.connectionRequirement, ConnectionRequirement.Required);
    });

    it('does not override manually set value for sync table', () => {
      pack.setUserAuthentication({type: AuthenticationType.HeaderBearerToken});
      addDummySyncTable(pack, {connectionRequirement: ConnectionRequirement.None});
      assert.equal(pack.syncTables[0].getter.connectionRequirement, ConnectionRequirement.None);
    });

    it('works for sync table parameter autocomplete', () => {
      pack.setUserAuthentication({type: AuthenticationType.HeaderBearerToken});
      addDummySyncTable(pack, {
        parameters: [
          makeParameter({type: ParameterType.String, name: 'p', description: '', autocomplete: ['foo', 'bar']}),
        ],
      });
      assert.equal(
        pack.syncTables[0].getter.parameters[0]?.autocomplete?.connectionRequirement,
        ConnectionRequirement.Required,
      );
    });

    it('works for sync table parameter autocomplete after the fact', () => {
      addDummySyncTable(pack, {
        parameters: [
          makeParameter({type: ParameterType.String, name: 'p', description: '', autocomplete: ['foo', 'bar']}),
        ],
      });
      pack.setUserAuthentication({type: AuthenticationType.HeaderBearerToken});
      assert.equal(
        pack.syncTables[0].getter.parameters[0]?.autocomplete?.connectionRequirement,
        ConnectionRequirement.Required,
      );
    });

    it('works for sync table cell autocomplete', () => {
      pack.setUserAuthentication({type: AuthenticationType.HeaderBearerToken});
      addDummySyncTable(pack, {
        schema: {
          type: ValueType.Object,
          id: 'foo',
          primary: 'foo',
          properties: {
            foo: {
              type: ValueType.String,
              codaType: ValueHintType.SelectList,
              mutable: true,
              options: () => {
                return ['bar'];
              },
            },
          },
        },
      });
      assert.equal(pack.syncTables[0].namedPropertyOptions!.foo.connectionRequirement, ConnectionRequirement.Required);
    });

    it('works for sync table cell autocomplete after the fact', () => {
      addDummySyncTable(pack, {
        schema: {
          type: ValueType.Object,
          id: 'foo',
          primary: 'foo',
          properties: {
            foo: {
              type: ValueType.String,
              codaType: ValueHintType.SelectList,
              mutable: true,
              options: () => {
                return ['bar'];
              },
            },
          },
        },
      });
      assert.equal(pack.syncTables[0].namedPropertyOptions!.foo.connectionRequirement, ConnectionRequirement.Optional);
      pack.setUserAuthentication({type: AuthenticationType.HeaderBearerToken});
      assert.equal(pack.syncTables[0].namedPropertyOptions!.foo.connectionRequirement, ConnectionRequirement.Required);
    });

    it('works for dynamic sync table metadata formulas', () => {
      pack.setUserAuthentication({
        type: AuthenticationType.HeaderBearerToken,
        defaultConnectionRequirement: ConnectionRequirement.Optional,
      });
      addDummyDynamicSyncTable(pack, {
        getName: makeMetadataFormula(async () => 'name'),
        identityName: 'Foo',
        getDisplayUrl: makeMetadataFormula(async () => 'display-url'),
        getSchema: makeMetadataFormula(async () => makeSchema({type: ValueType.Array, items: dummyObjectSchema})),
        listDynamicUrls: makeMetadataFormula(async () => ['url']),
        searchDynamicUrls: makeMetadataFormula(async () => ['url']),
      });
      const syncTable = pack.syncTables[0] as DynamicSyncTableDef<any, any, any, any, any, any>;
      assert.equal(syncTable.getName.connectionRequirement, ConnectionRequirement.Optional);
      assert.equal(syncTable.getDisplayUrl.connectionRequirement, ConnectionRequirement.Optional);
      assert.equal(syncTable.getSchema.connectionRequirement, ConnectionRequirement.Optional);
      assert.equal(syncTable.listDynamicUrls!.connectionRequirement, ConnectionRequirement.Optional);
      assert.equal(syncTable.searchDynamicUrls!.connectionRequirement, ConnectionRequirement.Optional);
    });

    it('works for dynamic sync table metadata formulas after the fact', () => {
      addDummyDynamicSyncTable(pack, {
        getName: makeMetadataFormula(async () => 'name'),
        identityName: 'Foo',
        getDisplayUrl: makeMetadataFormula(async () => 'display-url'),
        getSchema: makeMetadataFormula(async () => makeSchema({type: ValueType.Array, items: dummyObjectSchema})),
        listDynamicUrls: makeMetadataFormula(async () => ['url']),
        searchDynamicUrls: makeMetadataFormula(async () => ['url']),
      });
      pack.setUserAuthentication({
        type: AuthenticationType.HeaderBearerToken,
        defaultConnectionRequirement: ConnectionRequirement.Optional,
      });
      const syncTable = pack.syncTables[0] as DynamicSyncTableDef<any, any, any, any, any, any>;
      assert.equal(syncTable.getName.connectionRequirement, ConnectionRequirement.Optional);
      assert.equal(syncTable.getDisplayUrl.connectionRequirement, ConnectionRequirement.Optional);
      assert.equal(syncTable.getSchema.connectionRequirement, ConnectionRequirement.Optional);
      assert.equal(syncTable.listDynamicUrls!.connectionRequirement, ConnectionRequirement.Optional);
      assert.equal(syncTable.searchDynamicUrls!.connectionRequirement, ConnectionRequirement.Optional);
    });

    // This is demonstrating a quirk of setDefaultConnectionRequirement()
    // documented in the lengthy comment in that method. We don't about
    // supporting the behavior in this test, it's simply demonstarting that
    // it occurs, and perhaps one day we can eliminate the behavior and
    // remove this test.
    it('unfortunate behavior that default connection requirement overrides explicit connection requirement on dynamic sync table formulas', () => {
      addDummyDynamicSyncTable(pack, {
        getName: makeMetadataFormula(async () => 'name', {connectionRequirement: ConnectionRequirement.None}),
        identityName: 'Foo',
        getDisplayUrl: makeMetadataFormula(async () => 'display-url', {
          connectionRequirement: ConnectionRequirement.None,
        }),
        getSchema: makeMetadataFormula(async () => makeSchema({type: ValueType.Array, items: dummyObjectSchema}), {
          connectionRequirement: ConnectionRequirement.None,
        }),
        listDynamicUrls: makeMetadataFormula(async () => ['url'], {connectionRequirement: ConnectionRequirement.None}),
        searchDynamicUrls: makeMetadataFormula(async () => ['url'], {
          connectionRequirement: ConnectionRequirement.None,
        }),
      });
      pack.setUserAuthentication({
        type: AuthenticationType.HeaderBearerToken,
        defaultConnectionRequirement: ConnectionRequirement.Optional,
      });
      const syncTable = pack.syncTables[0] as DynamicSyncTableDef<any, any, any, any, any, any>;
      assert.equal(syncTable.getName.connectionRequirement, ConnectionRequirement.Optional);
      assert.equal(syncTable.getDisplayUrl.connectionRequirement, ConnectionRequirement.Optional);
      assert.equal(syncTable.getSchema.connectionRequirement, ConnectionRequirement.Optional);
      assert.equal(syncTable.listDynamicUrls!.connectionRequirement, ConnectionRequirement.Optional);
      assert.equal(syncTable.searchDynamicUrls!.connectionRequirement, ConnectionRequirement.Optional);
    });

    it('omits codaType as a formula property but preserves it in the schema definition', () => {
      pack.addFormula({
        resultType: ValueType.String,
        codaType: ValueHintType.Html,
        name: 'MyFormula',
        description: 'My description.',
        parameters: [],
        execute: async ([]) => {
          return ``;
        },
      });

      const formula = pack.formulas[0];
      assert.isUndefined((formula as any).codaType);
      assert.equal((formula as unknown as StringPackFormula<any>).schema?.codaType, ValueHintType.Html);
    });
  });

  describe('metadata formula shorthand syntax', () => {
    it('SetEndpoint.getOptions, user authentication', () => {
      pack.setUserAuthentication({
        type: AuthenticationType.HeaderBearerToken,
        postSetup: [
          {
            type: PostSetupType.SetEndpoint,
            name: 'set-endpoint',
            description: 'sets endpoint',
            getOptions: async () => [{display: 'Display', value: 'value'}],
          },
        ],
      });
      assertCondition(pack.defaultAuthentication?.type === AuthenticationType.HeaderBearerToken);
      const {postSetup} = pack.defaultAuthentication;
      assert.ok(postSetup);
      // Make sure we converted the shorthand function into a full formula def.
      assert.ok(postSetup?.[0].getOptions!.name);
      assert.ok(postSetup?.[0].getOptions!.execute);
    });

    it('SetEndpoint.getOptions, system authentication', () => {
      pack.setSystemAuthentication({
        type: AuthenticationType.HeaderBearerToken,
        postSetup: [
          {
            type: PostSetupType.SetEndpoint,
            name: 'set-endpoint',
            description: 'sets endpoint',
            getOptions: async () => [{display: 'Display', value: 'value'}],
          },
        ],
      });
      assertCondition(pack.systemConnectionAuthentication?.type === AuthenticationType.HeaderBearerToken);
      const {postSetup} = pack.systemConnectionAuthentication;
      assert.ok(postSetup);
      // Make sure we converted the shorthand function into a full formula def.
      assert.ok(postSetup?.[0].getOptions!.name);
      assert.ok(postSetup?.[0].getOptions!.execute);
    });
  });

  describe('does not re-normalize input schemas', () => {
    it('in formulas', () => {
      const formulaAttributes: ObjectFormulaDef<ParamDefs, GenericObjectSchema> = {
        name: 'formula1',
        description: '',
        parameters: [],
        resultType: ValueType.Object,
        schema: dummyObjectSchema,
        execute: () => ({}),
      };
      pack.addFormula({...formulaAttributes});
      pack.addFormula({...formulaAttributes, name: 'formula2'});
    });

    it('in sync tables', () => {
      // We don't re-use dummyObjectSchema because it has an identity.
      const schema = makeObjectSchema({
        id: 'foo',
        primary: 'foo',
        properties: {
          foo: {type: ValueType.String},
        },
      });
      const tableAttributes: SyncTableOptions<string, string, ParamDefs, GenericObjectSchema, any, any> = {
        name: 'table1',
        identityName: 'table1',
        schema,
        formula: {
          name: 'formula',
          description: '',
          parameters: [],
          execute: async () => ({result: []}),
        },
      };
      pack.addSyncTable({...tableAttributes});
      pack.addSyncTable({...tableAttributes, name: 'table2', identityName: 'table2'});
    });

    it('in dynamic sync tables (placeholder schema)', () => {
      // We don't re-use dummyObjectSchema because it has an identity.
      const schema = makeObjectSchema({
        id: 'foo',
        primary: 'foo',
        properties: {
          foo: {type: ValueType.String},
        },
      });
      const tableAttributes: DynamicSyncTableOptions<string, string, ParamDefs, GenericObjectSchema, any, any> = {
        name: 'table1',
        identityName: 'table1',
        placeholderSchema: schema,
        getDisplayUrl: makeMetadataFormula(async () => 'display-url'),
        getName: makeMetadataFormula(async () => 'name'),
        getSchema: makeMetadataFormula(async () => schema),
        formula: {
          name: 'formula',
          description: '',
          parameters: [],
          execute: async () => ({result: []}),
        },
      };
      pack.addDynamicSyncTable({...tableAttributes});
      pack.addDynamicSyncTable({...tableAttributes, name: 'table2', identityName: 'table2'});
    });
  });

  describe('skills', () => {
    let skill: Skill;
    beforeEach(() => {
      skill = {
        name: 'MySkill',
        displayName: 'My Display Name',
        description: 'My description.',
        prompt: 'My prompt',
        tools: [{type: ToolType.Knowledge, source: {type: KnowledgeToolSourceType.Global}}],
      };
    });

    it('adds skills', () => {
      pack.addSkill(skill);
      assert.equal(pack.skills.length, 1);
      assert.deepEqual(pack.skills[0], skill);
    });

    it('sets chat skill', () => {
      const chatSkill: Skill = {
        name: 'DefaultChat',
        displayName: 'Chat',
        description: 'Default chat experience.',
        prompt: 'You are an expert in this pack.',
        tools: [{type: ToolType.Pack}],
      };
      pack.setChatSkill(chatSkill);
      assert.deepEqual(pack.chatSkill, chatSkill);
    });

    it('sets chat skill with contact resolution tool', () => {
      const chatSkill: Skill = {
        name: 'DefaultChat',
        displayName: 'Chat',
        description: 'Default chat experience.',
        prompt: 'You are an expert in this pack.',
        tools: [{type: ToolType.Pack}, {type: ToolType.ContactResolution}],
      };
      pack.setChatSkill(chatSkill);
      assert.deepEqual(pack.chatSkill, chatSkill);
      assert.equal(pack.chatSkill?.tools?.length, 2);
    });

    it('sets bench initialization skill', () => {
      const benchSkill: Skill = {
        name: 'BenchInit',
        displayName: 'Bench Initialization',
        description: 'Initializes the agent in the bench.',
        prompt: 'You are initializing...',
        tools: [{type: ToolType.Pack}],
      };
      pack.setBenchInitializationSkill(benchSkill);
      assert.deepEqual(pack.benchInitializationSkill, benchSkill);
    });

    it('sets skill entrypoints (deprecated)', () => {
      pack.setSkillEntrypoints({
        benchInitialization: {skillName: skill.name},
        defaultChat: {skillName: skill.name},
      });
      assert.deepEqual(pack.skillEntrypoints, {
        benchInitialization: {skillName: skill.name},
        defaultChat: {skillName: skill.name},
      });
    });
  });

  describe('instructions support', () => {
    it('accepts instructions on addFormula()', () => {
      pack.addFormula({
        resultType: ValueType.String,
        name: 'WithInstructions',
        description: 'desc',
        instructions: 'formula-instructions',
        parameters: [],
        execute: () => '',
      });
      assert.equal((pack.formulas[0] as any).instructions, 'formula-instructions');
    });

    it('accepts instructions on parameters', () => {
      pack.addFormula({
        resultType: ValueType.String,
        name: 'ParamInstructions',
        description: 'desc',
        parameters: [
          makeParameter({
            type: ParameterType.String,
            name: 'p',
            description: 'param',
            instructions: 'param-instructions',
          }),
        ],
        execute: () => '',
      });
      assert.equal((pack.formulas[0].parameters[0] as any).instructions, 'param-instructions');
    });
  });

  describe('suggested actions', () => {
    const explain = {name: 'explain', displayName: 'Explain this', prompt: 'Explain the selection', contextual: true};
    const ticketStatus = {name: 'ticketStatus', displayName: 'Check ticket status', prompt: 'Show open tickets'};

    function validate() {
      return validatePackVersionMetadata(compilePackMetadata(pack as unknown as PackVersionDefinition), undefined);
    }

    it('keeps contextual and shares one list with addSuggestedPrompt', () => {
      pack.addSuggestedAction(explain).addSuggestedPrompt(ticketStatus);
      assert.deepEqual(pack.suggestedPrompts, [explain, ticketStatus]);
      assert.notProperty(pack.suggestedPrompts[1], 'contextual');
    });

    it('round-trips contextual through compile and validation', async () => {
      pack.setVersion('1.0.0').addSuggestedAction(explain);
      assert.deepEqual((await validate()).suggestedPrompts, [explain]);
    });

    it('throws on a fourth action, counting prompts too', () => {
      pack.addSuggestedPrompt(ticketStatus);
      for (const name of ['a', 'b']) {
        pack.addSuggestedAction({name, displayName: name, prompt: name});
      }
      assert.throws(() => pack.addSuggestedAction(explain), /at most 3 suggested actions/);
      assert.lengthOf(pack.suggestedPrompts, 3);
    });

    it('does not edit the list passed to newConnector', () => {
      const seed = [ticketStatus];
      newPack({suggestedPrompts: seed}).addSuggestedAction(explain);
      assert.deepEqual(seed, [ticketStatus]);
    });
  });
});

describe('Agent builder', () => {
  let agent: AgentDefinitionBuilder;

  beforeEach(() => {
    agent = newAgent();
  });

  it('declares itself before it has any content', () => {
    // The definition's presence is what marks this as an agent.
    assert.deepEqual(agent.agent, {tools: []});
  });

  it('sets instructions', () => {
    agent.setInstructions('You help a team run async standups.');
    assert.deepEqual(agent.agent, {tools: [], instructions: 'You help a team run async standups.'});
  });

  describe('routines', () => {
    it('carries routines through JSON compilation without plain triggers', () => {
      const routine = {
        name: 'Daily brief',
        instructions: 'Include source links.',
        trigger: {kind: DefaultTriggerKind.WhileWriting, condition: 'When writing statistics'},
      } satisfies AgentRoutineDefinition;
      assert.strictEqual(agent.addDefaultRoutine(routine), agent);
      const metadata = JSON.parse(JSON.stringify(compilePackMetadata(agent as unknown as PackVersionDefinition)));
      assert.deepEqual(metadata.defaultRoutines, [routine]);
      assert.notProperty(metadata, 'defaultTriggers');
    });

    it('copies and freezes nested routine inputs without freezing caller objects', () => {
      const routine = {
        name: 'Deploy watch',
        trigger: {
          kind: DefaultTriggerKind.Event,
          type: EventTriggerType.Slack,
          eventType: SlackEventType.MessageKeyword,
          keywords: ['deploy'],
        },
      } satisfies AgentRoutineDefinition;
      agent.addDefaultRoutine(routine);
      routine.trigger.keywords.push('rollback');
      routine.name = 'Changed';
      assert.equal(agent.defaultRoutines?.[0].name, 'Deploy watch');
      assert.isTrue(Object.isFrozen(agent.defaultRoutines));
      assert.isTrue(Object.isFrozen(agent.defaultRoutines?.[0].trigger));
      assert.isFalse(Object.isFrozen(routine));
    });

    it('appends multiple routines without changing earlier declarations', () => {
      const trigger: DefaultTriggerDefinition = {
        kind: DefaultTriggerKind.WhileWriting,
        condition: 'When writing statistics',
      };
      agent.addDefaultRoutine({name: 'First', trigger});
      const first = agent.defaultRoutines;
      agent.addDefaultRoutine({instructions: 'Second action.', trigger});
      assert.lengthOf(first!, 1);
      assert.lengthOf(agent.defaultRoutines!, 2);
    });

    describe('mail triggers', () => {
      const filters: MailEventFilters = {
        conditions: [{field: MailFilterField.Subject, operator: FilterOperator.TextContains, value: 'invoice'}],
      };
      const uploaded: MailEventTriggerMetadata = {
        kind: DefaultTriggerKind.Event,
        type: EventTriggerType.Mail,
        mailEventType: MailEventType.MessageReceived,
        filters,
      };

      it('uploads eventType as mailEventType, which upload validation accepts', async () => {
        agent.setVersion('1.0.0');
        agent.setInstructions('Do a thing.');
        agent.addDefaultRoutine({
          name: 'Invoices',
          trigger: {
            kind: DefaultTriggerKind.Event,
            type: EventTriggerType.Mail,
            eventType: MailEventType.MessageReceived,
            filters,
          },
        });
        assert.deepEqual(agent.defaultRoutines?.[0].trigger, uploaded);
        assert.isFalse(Object.isFrozen(filters));
        const metadata = await validatePackVersionMetadata(
          compilePackMetadata(agent as unknown as PackVersionDefinition),
          undefined,
        );
        assert.deepEqual(metadata.defaultRoutines, [{name: 'Invoices', trigger: uploaded}]);
      });

      it('keeps mailEventType from an untyped caller written for SDK 1.21.0', () => {
        agent.addDefaultRoutine({name: 'Invoices', trigger: uploaded as unknown as MailEventTriggerDefinition});
        assert.deepEqual(agent.defaultRoutines?.[0].trigger, uploaded);
      });
    });

    it('rejects an unsafe schedule before changing builder state', () => {
      assert.throws(
        () =>
          agent.addDefaultRoutine({
            name: 'Brief',
            trigger: {kind: DefaultTriggerKind.Schedule, rruleString: 'RRULE:FREQ=DAILY'},
          }),
        /DTSTART/,
      );
      assert.isUndefined(agent.defaultRoutines);
    });

    it('is not available on a connector-only builder', () => {
      assert.notProperty(newPack(), 'addDefaultRoutine');
      assert.notProperty(newPack(), 'defaultRoutines');
    });
  });

  it('keeps the last instructions set', () => {
    agent.setInstructions('First.').setInstructions('Second.');
    assert.deepEqual(agent.agent, {tools: [], instructions: 'Second.'});
  });

  describe('setSetupInstructions', () => {
    it('omits firstRunSetup when not set', () => {
      agent.setInstructions('You help a team run async standups.').setVersion('1.0.0');
      assert.isFalse('firstRunSetup' in agent.agent);
      const metadata = compilePackMetadata(agent as unknown as PackVersionDefinition);
      assert.isFalse('firstRunSetup' in metadata.agent!);
    });

    it('chains, keeps the last value set, and accepts an empty string', () => {
      assert.strictEqual(agent.setSetupInstructions('First.'), agent);
      agent.setSetupInstructions('Second.');
      assert.deepEqual(agent.agent, {tools: [], firstRunSetup: 'Second.'});
      agent.setSetupInstructions('');
      assert.deepEqual(agent.agent, {tools: [], firstRunSetup: ''});
    });

    it('survives compilePackMetadata, JSON round-trip, and metadata validation', async () => {
      agent
        .setVersion('1.0.0')
        .setInstructions('You help a team run async standups.')
        .setSetupInstructions('Ask which channel to post to.');
      const metadata = JSON.parse(
        JSON.stringify(compilePackMetadata(agent as unknown as PackVersionDefinition)),
      ) as PackVersionMetadata;
      const validated = await validatePackVersionMetadata(metadata, undefined);
      assert.equal(validated.agent?.firstRunSetup, 'Ask which channel to post to.');
    });

    it('is absent on newPack()', () => {
      assert.notProperty(newPack(), 'setSetupInstructions');
    });
  });

  it('survives compilePackMetadata rather than being stripped', () => {
    agent.setInstructions('You help a team run async standups.').setVersion('1.0.0');
    const metadata = compilePackMetadata(agent as unknown as PackVersionDefinition);
    assert.deepEqual(metadata.agent, {tools: [], instructions: 'You help a team run async standups.'});
  });

  it('does not add a agent field to an ordinary pack', () => {
    const metadata = compilePackMetadata(newPack().setVersion('1.0.0') as PackVersionDefinition);
    assert.isUndefined(metadata.agent);
  });

  it('compiles with no connector building blocks of its own', () => {
    agent.setInstructions('You help a team run async standups.').setVersion('1.0.0');
    const metadata = compilePackMetadata(agent as unknown as PackVersionDefinition);
    assert.deepEqual(metadata.formulas, []);
    assert.deepEqual(metadata.syncTables, []);
    assert.deepEqual(metadata.formats, []);
    assert.isUndefined(metadata.networkDomains);
    assert.isUndefined(metadata.defaultAuthentication);
  });

  describe('tools', () => {
    it('starts with an empty tool list rather than no list at all', () => {
      agent.setInstructions('Do a thing.');
      assert.deepEqual(agent.agent.tools, []);
    });

    it('builds a tool for each capability turned on', () => {
      agent.setTools({docs: true, mail: true, webSearch: {allowedDomains: ['docs.example.com']}});
      assert.deepEqual(agent.agent.tools, [
        {type: ToolType.WebSearch, allowedDomains: ['docs.example.com']},
        {type: ToolType.CodaDocsAndTables},
        {type: ToolType.MailAndCalendar},
      ]);
    });

    it('compiles capture instructions to the Docs wire field for builders and plain manifests', async () => {
      const memory = {
        required: true,
        stores: [
          {
            name: 'preferences',
            description: 'Writing preferences',
            captureInstructions: 'Remember writing preferences.',
          },
          {name: 'projects', description: 'Projects', agentCanSave: true},
        ],
      };
      agent.setVersion('1.0.0').setInstructions('Help.').setMemory(memory);
      const plainManifest = {...newPack(), version: '1.0.0', agent: {instructions: 'Help.', tools: [], memory}};
      const builderManifest = agent as unknown as PackVersionDefinition; // allow-partial-cast: AgentDefinitionBuilder
      for (const manifest of [builderManifest, plainManifest]) {
        const metadata = compilePackMetadata(manifest);
        const validated = await validatePackVersionMetadata(JSON.parse(JSON.stringify(metadata)), undefined);
        assert.deepEqual(validated.agent?.memory, {
          required: true,
          stores: [
            {name: 'preferences', description: 'Writing preferences', capturePrompt: 'Remember writing preferences.'},
            {name: 'projects', description: 'Projects', agentCanSave: true},
          ],
        });
      }
      assert.deepEqual(agent.agent.memory, memory);
      assert.deepEqual(plainManifest.agent.memory, memory);
    });

    it('preserves disabled and default memory through compilation', () => {
      for (const memory of [false, {}, {required: true}] as const) {
        agent.setMemory(memory);
        const builderManifest = agent as unknown as PackVersionDefinition; // allow-partial-cast: AgentDefinitionBuilder
        assert.deepEqual(compilePackMetadata(builderManifest).agent?.memory, memory);
      }
    });

    it('configures memory independently of setTools and copies custom stores', () => {
      assert.isUndefined(agent.agent.memory);
      const store = {name: 'preferences', description: 'Writing preferences', agentCanSave: true};
      agent.setMemory({stores: [store], required: true});
      store.description = 'Changed after declaration';
      agent.setTools({docs: true});
      assert.deepEqual(agent.agent.memory, {
        stores: [{name: 'preferences', description: 'Writing preferences', agentCanSave: true}],
        required: true,
      });
      agent.setMemory(false);
      assert.strictEqual(agent.agent.memory, false);
      agent.setMemory({});
      assert.deepEqual(agent.agent.memory, {});
    });

    it('leaves out what was left out', () => {
      agent.setTools({docs: true});
      assert.deepEqual(agent.agent.tools, [{type: ToolType.CodaDocsAndTables}]);
    });

    it('treats false the same as absent', () => {
      agent.setTools({docs: true, mail: false});
      assert.deepEqual(agent.agent.tools, [{type: ToolType.CodaDocsAndTables}]);
    });

    it('takes web search without a domain restriction', () => {
      agent.setTools({webSearch: true});
      assert.deepEqual(agent.agent.tools, [{type: ToolType.WebSearch}]);
    });

    it('keeps an empty domain list, so validation can tell the author it is wrong', () => {
      agent.setTools({webSearch: {allowedDomains: []}});
      assert.deepEqual(agent.agent.tools, [{type: ToolType.WebSearch, allowedDomains: []}]);
    });

    describe('suggestion provider opt-in', () => {
      for (const useSuggestions of [undefined, false, true]) {
        for (const formulas of [undefined, [{formulaName: 'ExplainPrinciple'}]]) {
          it(`preserves formula selection with useSuggestions=${useSuggestions} and formulas=${Boolean(formulas)}`, async () => {
            const selection = {
              packId: 1234,
              ...(formulas ? {formulas} : {}),
              ...(useSuggestions !== undefined ? {useSuggestions} : {}),
            };
            agent.setVersion('1.0.0');
            agent.setInstructions('Check feedback.');
            agent.setTools({connectors: [selection]});
            const metadata = await validatePackVersionMetadata(
              compilePackMetadata(agent as unknown as PackVersionDefinition),
              undefined,
            );
            assert.deepEqual(metadata.agent?.tools, [{type: ToolType.Pack, ...selection}]);
          });
        }
      }
    });

    it('adds a connector pack', () => {
      agent.setTools({connectors: [{packId: 1234}]});
      assert.deepEqual(agent.agent.tools, [{type: ToolType.Pack, packId: 1234}]);
    });

    it('adds a connector by connectorId and keeps packId on the upload', () => {
      agent.setTools({
        connectors: [{connectorId: 1234, formulas: [{formulaName: 'CreateTask'}], mcpTools: [{toolName: 'search'}]}],
      });
      assert.deepEqual(agent.agent.tools, [
        {type: ToolType.Pack, packId: 1234, formulas: [{formulaName: 'CreateTask'}], mcpTools: [{toolName: 'search'}]},
      ]);
    });

    it('prefers connectorId when an untyped caller sets both', () => {
      // @ts-expect-error The type allows only one of connectorId and packId.
      agent.setTools({connectors: [{connectorId: 1234, packId: 5678}]});
      assert.deepEqual(agent.agent.tools, [{type: ToolType.Pack, packId: 1234}]);
    });

    it('validates a connector named by connectorId', async () => {
      agent.setVersion('1.0.0');
      agent.setInstructions('Do a thing.');
      agent.setTools({connectors: [{connectorId: 1234}]});
      const metadata = await validatePackVersionMetadata(
        compilePackMetadata(agent as unknown as PackVersionDefinition),
        undefined,
      );
      assert.deepEqual(metadata.agent?.tools, [{type: ToolType.Pack, packId: 1234}]);
    });

    it('rejects a connector that sets neither connectorId nor packId', async () => {
      agent.setVersion('1.0.0');
      agent.setInstructions('Do a thing.');
      agent.setTools({connectors: [{} as any]});
      await testHelper.willBeRejectedWith(
        validatePackVersionMetadata(compilePackMetadata(agent as unknown as PackVersionDefinition), undefined),
        /packId/,
      );
    });

    it('limits a connector to specific formulas', () => {
      agent.setTools({connectors: [{packId: 1234, formulas: [{formulaName: 'CreateTask'}]}]});
      assert.deepEqual(agent.agent.tools, [
        {type: ToolType.Pack, packId: 1234, formulas: [{formulaName: 'CreateTask'}]},
      ]);
    });

    it('limits a connector to specific MCP tools', () => {
      agent.setTools({
        connectors: [
          {packId: 1234, mcpTools: [{toolName: 'search_issues'}, {toolName: 'get_issue', serverName: 'jira'}]},
        ],
      });
      assert.deepEqual(agent.agent.tools, [
        {
          type: ToolType.Pack,
          packId: 1234,
          mcpTools: [{toolName: 'search_issues'}, {toolName: 'get_issue', serverName: 'jira'}],
        },
      ]);
    });

    it('limits formulas and MCP tools on the same connector independently', () => {
      agent.setTools({
        connectors: [{packId: 1234, formulas: [{formulaName: 'CreateTask'}], mcpTools: [{toolName: 'search_issues'}]}],
      });
      assert.deepEqual(agent.agent.tools, [
        {
          type: ToolType.Pack,
          packId: 1234,
          formulas: [{formulaName: 'CreateTask'}],
          mcpTools: [{toolName: 'search_issues'}],
        },
      ]);
    });

    it('takes more than one connector', () => {
      agent.setTools({connectors: [{packId: 1}, {packId: 2}]});
      assert.deepEqual(agent.agent.tools, [
        {type: ToolType.Pack, packId: 1},
        {type: ToolType.Pack, packId: 2},
      ]);
    });

    it('puts connectors after the built-in tools, the way the in-app builder does', () => {
      agent.setTools({docs: true, webSearch: true, mail: true, connectors: [{packId: 1234}]});
      assert.deepEqual(agent.agent.tools, [
        {type: ToolType.WebSearch},
        {type: ToolType.CodaDocsAndTables},
        {type: ToolType.MailAndCalendar},
        {type: ToolType.Pack, packId: 1234},
      ]);
    });

    it('keeps the last call', () => {
      agent.setTools({mail: true}).setTools({docs: true});
      assert.deepEqual(agent.agent.tools, [{type: ToolType.CodaDocsAndTables}]);
    });

    it('takes everything off again', () => {
      agent.setTools({docs: true}).setTools({});
      assert.deepEqual(agent.agent.tools, []);
    });

    it('leaves instructions alone', () => {
      agent.setInstructions('Do a thing.').setTools({docs: true});
      assert.deepEqual(agent.agent, {instructions: 'Do a thing.', tools: [{type: ToolType.CodaDocsAndTables}]});
    });

    it('carries tools through compilePackMetadata', () => {
      agent.setInstructions('Do a thing.').setTools({docs: true}).setVersion('1.0.0');
      const metadata = compilePackMetadata(agent as unknown as PackVersionDefinition);
      assert.deepEqual(metadata.agent, {
        instructions: 'Do a thing.',
        tools: [{type: ToolType.CodaDocsAndTables}],
      });
    });

    describe('required connectors', () => {
      it('puts required on the connector tools, and the result passes upload', async () => {
        agent
          .setVersion('1.0.0')
          .setInstructions('Do a thing.')
          .setTools({
            connectors: [
              {packId: 1001, required: true},
              {packId: 2001, required: {groupName: 'email'}},
              {packId: 2002, required: {groupName: 'email'}},
              {packId: 3001},
            ],
          });
        const metadata = await validatePackVersionMetadata(
          compilePackMetadata(agent as unknown as PackVersionDefinition),
          undefined,
        );
        assert.deepEqual(metadata.agent, {
          instructions: 'Do a thing.',
          tools: [
            {type: ToolType.Pack, packId: 1001, required: true},
            {type: ToolType.Pack, packId: 2001, required: {groupName: 'email'}},
            {type: ToolType.Pack, packId: 2002, required: {groupName: 'email'}},
            {type: ToolType.Pack, packId: 3001},
          ],
        });
      });

      it('treats required: false the same as absent, and leaves the key out', () => {
        agent.setTools({connectors: [{packId: 1, required: false}, {packId: 2}]});
        assert.deepEqual(agent.agent, {
          tools: [
            {type: ToolType.Pack, packId: 1},
            {type: ToolType.Pack, packId: 2},
          ],
        });
      });

      it("keeps its own read-only copy of the author's group", () => {
        const required = {groupName: 'email'};
        agent.setTools({connectors: [{packId: 2001, required}]});
        required.groupName = 'chat';
        assert.deepEqual(agent.agent.tools, [{type: ToolType.Pack, packId: 2001, required: {groupName: 'email'}}]);
        const loose = agent as any;
        assert.throws(() => {
          loose.agent.tools[0].required.groupName = 'chat';
        }, TypeError);
      });

      for (const required of [{groupName: ''}, {groupName: '  '}, {}, {group: 'email'}]) {
        it(`rejects required: ${JSON.stringify(required)} and keeps the earlier tools`, () => {
          agent.setTools({docs: true});
          assert.throws(
            () => agent.setTools({connectors: [{packId: 1, required: required as any}]}),
            'A required connector group needs a name containing non-whitespace text.',
          );
          assert.deepEqual(agent.agent.tools, [{type: ToolType.CodaDocsAndTables}]);
        });
      }

      it('treats required: null as absent', () => {
        agent.setTools({connectors: [{packId: 1, required: null as any}]});
        assert.deepEqual(agent.agent.tools, [{type: ToolType.Pack, packId: 1}]);
      });
    });
  });

  describe('suggested prompts', () => {
    const ticketStatus = {
      name: 'ticketStatus',
      displayName: 'Check ticket status',
      prompt: 'Show me the status of all open support tickets',
    };

    it('has none until one is added', () => {
      assert.isUndefined(agent.suggestedPrompts);
    });

    it('adds prompts in order', () => {
      const urgent = {name: 'urgent', displayName: 'Urgent items', prompt: 'Find urgent tickets'};
      agent.addSuggestedPrompt(ticketStatus).addSuggestedPrompt(urgent);
      assert.deepEqual(agent.suggestedPrompts, [ticketStatus, urgent]);
    });

    it('carries through compilePackMetadata', () => {
      agent.setInstructions('Do a thing.').addSuggestedPrompt(ticketStatus).setVersion('1.0.0');
      const metadata = compilePackMetadata(agent as unknown as PackVersionDefinition);
      assert.deepEqual(metadata.suggestedPrompts, [ticketStatus]);
    });

    it('copies the caller input rather than freezing it', () => {
      const prompt = {...ticketStatus};
      agent.addSuggestedPrompt(prompt);
      assert.isFalse(Object.isFrozen(prompt));
    });

    it('still compiles and validates once frozen', async () => {
      agent.setVersion('1.0.0').setInstructions('Do a thing.').addSuggestedPrompt(ticketStatus);
      const result = await validatePackVersionMetadata(
        compilePackMetadata(agent as unknown as PackVersionDefinition),
        undefined,
      );
      assert.deepEqual(result.suggestedPrompts, [ticketStatus]);
    });
  });

  describe('suggested actions', () => {
    const explain = {name: 'explain', displayName: 'Explain this', prompt: 'Explain the selection', contextual: true};
    const ticketStatus = {name: 'ticketStatus', displayName: 'Check ticket status', prompt: 'Show open tickets'};

    function validate() {
      return validatePackVersionMetadata(compilePackMetadata(agent as unknown as PackVersionDefinition), undefined);
    }

    it('stores an action under suggestedPrompts and keeps contextual', () => {
      agent.addSuggestedAction(explain).addSuggestedAction(ticketStatus);
      assert.deepEqual(agent.suggestedPrompts, [explain, ticketStatus]);
      assert.isTrue(agent.suggestedPrompts![0].contextual);
      assert.notProperty(agent.suggestedPrompts![1], 'contextual');
    });

    it('round-trips contextual through compile and validation', async () => {
      agent.setVersion('1.0.0').setInstructions('Do a thing.').addSuggestedAction(explain);
      const result = await validate();
      assert.deepEqual(result.suggestedPrompts, [explain]);
    });

    it('keeps addSuggestedPrompt working in the same list', () => {
      agent.addSuggestedPrompt(ticketStatus).addSuggestedAction(explain);
      assert.deepEqual(agent.suggestedPrompts, [ticketStatus, explain]);
    });

    it('copies the caller input rather than freezing it', () => {
      const action = {...explain};
      agent.addSuggestedAction(action);
      assert.isFalse(Object.isFrozen(action));
    });

    it('throws on a fourth action, counting prompts too', () => {
      agent.addSuggestedPrompt(ticketStatus);
      for (const name of ['a', 'b']) {
        agent.addSuggestedAction({name, displayName: name, prompt: name});
      }
      assert.throws(() => agent.addSuggestedAction(explain), /at most 3 suggested actions/);
      assert.lengthOf(agent.suggestedPrompts!, 3);
    });

    it('rejects a duplicate name', async () => {
      agent.setVersion('1.0.0').setInstructions('Do a thing.');
      agent.addSuggestedAction(explain).addSuggestedAction({...ticketStatus, name: 'explain'});
      assert.match((await testHelper.willBeRejected(validate())).message, /names must be unique/);
    });

    it('rejects a prompt over 500 characters', async () => {
      agent.setVersion('1.0.0').setInstructions('Do a thing.');
      agent.addSuggestedAction({...explain, prompt: 'a'.repeat(501)});
      assert.match((await testHelper.willBeRejected(validate())).message, /expected string to have <=500 characters/);
    });

    it('rejects a non-boolean contextual', async () => {
      agent.setVersion('1.0.0').setInstructions('Do a thing.');
      agent.addSuggestedAction({...explain, contextual: 'yes' as any});
      assert.match((await testHelper.willBeRejected(validate())).message, /expected boolean/);
    });
  });

  it('rejects blank routines before appending them', () => {
    const agent = newAgent();
    const trigger = {kind: DefaultTriggerKind.WhileWriting as const, condition: 'x'};
    for (const fields of [{}, {name: ''}, {instructions: '  \n'}, {name: ' ', instructions: ''}]) {
      assert.throws(
        () => agent.addDefaultRoutine({...fields, trigger}),
        /A routine needs a name or instructions containing non-whitespace text/,
      );
      assert.equal(agent.defaultRoutines, undefined);
    }
  });

  describe('withheld surface', () => {
    it('is not reachable through the types', () => {
      // Checked by tsc, not at runtime: if one of these stops being an error, the directive
      // above it becomes the error and the build fails. Never actually called.
      function checkedByTscOnly(builder: AgentDefinitionBuilder) {
        // @ts-expect-error only newAgent() can stamp an agent
        newPack({agent: {instructions: 'x'}});
        // @ts-expect-error only newAgent() can stamp firstRunSetup
        newPack({agent: {firstRunSetup: 'x'}});
        // @ts-expect-error nor can the builder be constructed with one
        new PackDefinitionBuilder({agent: {instructions: 'x'}});
        // @ts-expect-error the browser-facing metadata must not carry the instructions
        (undefined as unknown as ExternalPackVersionMetadata).agent!.instructions;
        // @ts-expect-error the browser-facing metadata must not carry firstRunSetup
        (undefined as unknown as ExternalPackVersionMetadata).agent!.firstRunSetup;
        // @ts-expect-error setup instructions are not authorable on a connector builder
        newPack().setSetupInstructions('x');
        // @ts-expect-error connector building blocks are not authorable on an agent
        builder.addFormula({});
        // @ts-expect-error nor are their fields
        builder.formulas.push();
        // @ts-expect-error an agent takes no seed definition
        newAgent({formulas: []});
        // @ts-expect-error MCP belongs on a connector packId, not as a top-level boolean
        builder.setTools({mcp: true});
        // @ts-expect-error only newAgent() can stamp default triggers
        newPack({defaultTriggers: {}});
        // @ts-expect-error only newAgent() can stamp routines
        newPack({defaultRoutines: []});
        // @ts-expect-error routines are not authorable on a connector builder
        newPack().addDefaultRoutine({name: 'Brief'});
        // @ts-expect-error browser-facing metadata must not carry routine instructions
        (undefined as unknown as ExternalPackVersionMetadata).defaultRoutines;
        // @ts-expect-error routines are reachable only through addDefaultRoutine
        builder.defaultRoutines = [];
        // @ts-expect-error the routine list is immutable
        builder.defaultRoutines?.push({
          name: 'Brief',
          trigger: {kind: DefaultTriggerKind.WhileWriting, condition: 'x'},
        });
        // @ts-expect-error nested routine metadata is immutable
        builder.defaultRoutines![0].instructions = 'Changed';
        // @ts-expect-error the agent is reachable only through its setters
        builder.agent.instructions = 'x';
        // @ts-expect-error firstRunSetup is reachable only through its setter
        builder.agent.firstRunSetup = 'x';
        // @ts-expect-error as is its tool list
        builder.agent.tools = [];
        // @ts-expect-error which cannot be mutated in place either
        builder.agent.tools?.push({type: ToolType.CodaDocsAndTables});
        // @ts-expect-error nor can the agent be replaced wholesale
        builder.agent = {tools: []};
        const tool = builder.agent.tools![0];
        if (tool.type === ToolType.Pack) {
          // @ts-expect-error and it reaches into each tool
          tool.packId = 1234;
          // @ts-expect-error including a connector's formula list
          tool.formulas?.push({formulaName: 'CreateTask'});
        }
        const trigger = builder.defaultRoutines![0].trigger;
        if (trigger.kind === DefaultTriggerKind.Schedule) {
          // @ts-expect-error and into each routine trigger
          trigger.rruleString = 'RRULE:FREQ=DAILY';
        }
      }
      assert.isFunction(checkedByTscOnly);
    });

    it('is not reachable at runtime either', () => {
      // Enumerated rather than hardcoded, so a method added to ConnectorDefinitionBuilder later
      // can't quietly become reachable on an agent.
      const authorableOnAgent = ['addSuggestedAction', 'addSuggestedPrompt'];
      const packOnly = Object.getOwnPropertyNames(ConnectorDefinitionBuilder.prototype).filter(
        name => name !== 'constructor' && !name.startsWith('_') && !authorableOnAgent.includes(name),
      );
      assert.includeMembers(packOnly, ['addFormula', 'addSyncTable', 'setUserAuthentication']);
      const reachable = packOnly.filter(name => (agent as any)[name] !== undefined);
      assert.deepEqual(reachable, [], 'nothing pack-only is reachable on an agent');
    });

    it('shares nothing else through the base class', () => {
      assert.deepEqual(
        Object.getOwnPropertyNames(BaseDefinitionBuilder.prototype).filter(name => name !== 'constructor'),
        ['setVersion'],
      );
    });

    it('is read-only at runtime, not just in the types', () => {
      agent
        .setTools({
          connectors: [
            {packId: 1234, formulas: [{formulaName: 'CreateTask'}], mcpTools: [{toolName: 'search_issues'}]},
          ],
        })
        .addDefaultRoutine({
          name: 'Daily',
          trigger: {kind: DefaultTriggerKind.Schedule, rruleString: 'DTSTART:20260101T090000Z\nRRULE:FREQ=DAILY'},
        });
      const loose = agent as any;
      assert.throws(() => (loose.agent = {tools: []}), TypeError);
      assert.throws(() => (loose.agent.instructions = 'x'), TypeError);
      assert.throws(() => (loose.agent.firstRunSetup = 'x'), TypeError);
      assert.throws(() => loose.agent.tools.push({type: ToolType.CodaDocsAndTables}), TypeError);
      assert.throws(() => loose.agent.tools[0].formulas.push({formulaName: 'Other'}), TypeError);
      assert.throws(() => loose.agent.tools[0].mcpTools.push({toolName: 'other'}), TypeError);
      assert.throws(() => (loose.defaultRoutines = []), TypeError);
      assert.throws(() => loose.defaultRoutines.push({name: 'x'}), TypeError);
      assert.throws(() => (loose.defaultRoutines[0].trigger.rruleString = 'x'), TypeError);
    });

    it("copies the caller's input rather than freezing it", () => {
      const formulas = [{formulaName: 'CreateTask'}];
      const mcpTools = [{toolName: 'search_issues'}];
      const keywords = ['renewal'];
      agent.setTools({connectors: [{packId: 1234, formulas, mcpTools}]}).addDefaultRoutine({
        name: 'Renewal follow-up',
        trigger: {
          kind: DefaultTriggerKind.Event,
          type: EventTriggerType.Notetaker,
          eventType: NotetakerEventType.MeetingSummaryCompleted,
          filters: {keywords},
        },
      });
      assert.isFalse(Object.isFrozen(formulas));
      assert.isFalse(Object.isFrozen(mcpTools));
      assert.isFalse(Object.isFrozen(keywords));
    });

    it('still compiles and validates once frozen', async () => {
      agent
        .setVersion('1.0.0')
        .setInstructions('Do a thing.')
        .setTools({
          docs: true,
          webSearch: {allowedDomains: ['docs.example.com']},
          connectors: [{packId: 1234, formulas: [{formulaName: 'CreateTask'}]}],
        })
        .addDefaultRoutine({
          name: 'Daily',
          trigger: {kind: DefaultTriggerKind.Schedule, rruleString: 'DTSTART:20260101T090000Z\nRRULE:FREQ=DAILY'},
        })
        .addDefaultRoutine({
          name: 'Deploy watch',
          trigger: {
            kind: DefaultTriggerKind.Event,
            type: EventTriggerType.Slack,
            eventType: SlackEventType.MessageKeyword,
            keywords: ['deploy'],
          },
        })
        .addDefaultRoutine({
          name: 'Answer mentions',
          trigger: {
            kind: DefaultTriggerKind.Event,
            type: EventTriggerType.Slack,
            eventType: SlackEventType.AgentMentioned,
          },
        })
        .addDefaultRoutine({
          name: 'Labeled mail',
          trigger: {
            kind: DefaultTriggerKind.Event,
            type: EventTriggerType.Mail,
            eventType: MailEventType.LabelAdded,
          },
        });
      const result = await validatePackVersionMetadata(
        compilePackMetadata(agent as unknown as PackVersionDefinition),
        undefined,
      );
      assert.lengthOf(result.agent!.tools, 3);
      assert.lengthOf(result.defaultRoutines!, 4);
      assert.deepEqual(result.defaultRoutines![2].trigger, {
        kind: DefaultTriggerKind.Event,
        type: EventTriggerType.Slack,
        eventType: SlackEventType.AgentMentioned,
      });
      assert.deepEqual(result.defaultRoutines![3].trigger, {
        kind: DefaultTriggerKind.Event,
        type: EventTriggerType.Mail,
        mailEventType: MailEventType.LabelAdded,
      });
    });
  });
});
