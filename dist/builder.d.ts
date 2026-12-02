import type { AdminAuthentication } from './types';
import type { AdminAuthenticationDef } from './types';
import type { AgentDefinition } from './types';
import type { AgentRoutineDefinition } from './types';
import type { AgentRoutineMetadata } from './types';
import type { AgentToolsDef } from './types';
import type { Authentication } from './types';
import type { BasicComponentDefinition } from './types';
import type { DeepReadonly } from './type_utils';
import type { DynamicSyncTableOptions } from './api';
import type { Format } from './types';
import type { Formula } from './api';
import type { FormulaDefinitionOptions } from './api';
import type { MCPServer } from './types';
import type { ObjectSchema } from './schema';
import type { ObjectSchemaDefinition } from './schema';
import type { PackVersionDefinition } from './types';
import type { ParamDefs } from './api_types';
import type { PartialSkillDef } from './types';
import type { Schema } from './schema';
import type { Skill } from './types';
import type { SkillEntrypoints } from './types';
import type { SuggestedAction } from './types';
import type { SuggestedPrompt } from './types';
import type { SuggestionProvider } from './types';
import type { SyncExecutionContext } from './api_types';
import type { SyncPassthroughData } from './api';
import type { SyncTable } from './api';
import type { SyncTableOptions } from './api';
import type { SystemAuthentication } from './types';
import type { SystemAuthenticationDef } from './types';
import type { UserAuthenticationDef } from './api_types';
import type { ValueType } from './schema';
/**
 * Creates a new skeleton connector definition that can be added to.
 * Returns a {@link PackDefinitionBuilder} for compatibility. Use as a {@link ConnectorDefinitionBuilder}.
 *
 * @example
 * ```
 * export const connector = newConnector();
 * connector.addFormula({resultType: ValueType.String, name: 'MyFormula', ...});
 * connector.addSyncTable('MyTable', ...);
 * connector.setUserAuthentication({type: AuthenticationType.HeaderBearerToken});
 * ```
 */
export declare function newConnector(definition?: Partial<Omit<PackVersionDefinition, 'agent' | 'defaultTriggers' | 'defaultRoutines'>>): PackDefinitionBuilder;
/**
 * Creates a new skeleton pack definition that can be added to.
 *
 * @deprecated Use {@link newConnector}.
 *
 * @example
 * ```
 * export const pack = newPack();
 * pack.addFormula({resultType: ValueType.String, name: 'MyFormula', ...});
 * pack.addSyncTable('MyTable', ...);
 * pack.setUserAuthentication({type: AuthenticationType.HeaderBearerToken});
 * ```
 */
export declare function newPack(definition?: Partial<Omit<PackVersionDefinition, 'agent' | 'defaultTriggers' | 'defaultRoutines'>>): PackDefinitionBuilder;
/**
 * Creates a new agent definition you can configure with builder methods.
 *
 * @example
 * ```
 * export const agent = newAgent();
 * agent.setInstructions('You help a team run async standups. Keep replies short.');
 * ```
 */
export declare function newAgent(): AgentDefinitionBuilder;
/**
 * Fields and methods shared by {@link ConnectorDefinitionBuilder} and {@link AgentDefinitionBuilder}.
 *
 * @internal
 * @hidden
 */
export declare class BaseDefinitionBuilder {
    /**
     * See {@link ComponentVersionDefinition.version}.
     */
    version?: string;
    /**
     * Sets the semantic version of this definition version, e.g. `'1.2.3'`.
     *
     * This is optional, and you only need to provide a version if you are manually doing
     * semantic versioning, or using the CLI. If using the web editor, you can omit this
     * and the web editor will automatically provide an appropriate semantic version
     * each time you build a version.
     *
     * @example
     * ```
     * builder.setVersion('1.2.3');
     * ```
     */
    setVersion(version: string): this;
}
/** A class that assists in constructing a connector definition. Use {@link newConnector} to create one. */
export declare class ConnectorDefinitionBuilder extends BaseDefinitionBuilder implements BasicComponentDefinition {
    /**
     * See {@link ComponentVersionDefinition.formulas}.
     */
    formulas: Formula[];
    /**
     * See {@link ComponentVersionDefinition.formats}.
     */
    formats: Format[];
    /**
     * See {@link ComponentVersionDefinition.syncTables}.
     */
    syncTables: SyncTable[];
    /**
     * See {@link ComponentVersionDefinition.skills}.
     *
     * @deprecated Skills are no longer used. Connectors should not set tools.
     */
    skills: Skill[];
    /**
     * See {@link ComponentVersionDefinition.skillEntrypoints}.
     * @deprecated No longer used, now that agents are connectors.
     */
    skillEntrypoints?: SkillEntrypoints;
    /**
     * See {@link ComponentVersionDefinition.chatSkill}.
     * @hidden
     * @deprecated No longer used, now that agents are connectors.
     */
    chatSkill?: PartialSkillDef;
    /**
     * See {@link ComponentVersionDefinition.benchInitializationSkill}.
     * @hidden
     * @deprecated No longer used, now that agents are connectors.
     */
    benchInitializationSkill?: PartialSkillDef;
    /**
     * See {@link ComponentVersionDefinition.suggestedPrompts}. Set via `addSuggestedAction`.
     * @hidden
     * @deprecated Use `addSuggestedAction()` instead.
     */
    suggestedPrompts: SuggestedAction[];
    /**
     * See {@link ComponentVersionDefinition.networkDomains}.
     */
    networkDomains: string[];
    /**
     * See {@link ComponentVersionDefinition.mcpServers}.
     * @hidden
     */
    mcpServers: MCPServer[];
    /**
     * Direct while-writing checkers.
     * @hidden Experimental early access for internal users and approved external developers; the shape may change.
     */
    suggestionProviders?: SuggestionProvider[];
    /**
     * See {@link ComponentVersionDefinition.defaultAuthentication}.
     */
    defaultAuthentication?: Authentication;
    /**
     * See {@link ComponentVersionDefinition.systemConnectionAuthentication}.
     */
    systemConnectionAuthentication?: SystemAuthentication;
    /**
     * See {@link ComponentVersionDefinition.adminAuthentications}.
     * @hidden
     */
    adminAuthentications?: AdminAuthentication[];
    /** @deprecated */
    formulaNamespace?: string;
    private _defaultConnectionRequirement;
    /**
     * Constructs a {@link ConnectorDefinitionBuilder}. However, `sdk.newConnector()` should be used instead
     * rather than constructing a builder directly.
     */
    constructor(definition?: Partial<Omit<PackVersionDefinition, 'agent' | 'defaultTriggers' | 'defaultRoutines'>>);
    /**
     * Adds a formula definition to this connector.
     *
     * In the web editor, the `/Formula` shortcut will insert a snippet of a skeleton formula.
     *
     * @example
     * ```
     * connector.addFormula({
     *   resultType: ValueType.String,
     *   name: 'MyFormula',
     *   description: 'My description.',
     *   parameters: [
     *     makeParameter({
     *       type: ParameterType.String,
     *       name: 'myParam',
     *       description: 'My param description.',
     *     }),
     *   ],
     *   execute: async ([param]) => {
     *     return `Hello ${param}`;
     *   },
     * });
     * ```
     */
    addFormula<ParamDefsT extends ParamDefs, ResultT extends ValueType, SchemaT extends Schema>(definition: {
        resultType: ResultT;
    } & FormulaDefinitionOptions<ParamDefsT, ResultT, SchemaT>): this;
    /**
     * Adds a sync table definition to this connector.
     *
     * In the web editor, the `/SyncTable` shortcut will insert a snippet of a skeleton sync table.
     *
     * @example
     * ```
     * connector.addSyncTable({
     *   name: 'MySyncTable',
     *   identityName: 'EntityName',
     *   schema: sdk.makeObjectSchema({
     *     ...
     *   }),
     *   formula: {
     *     ...
     *   },
     * });
     * ```
     */
    addSyncTable<K extends string, L extends string, ParamDefsT extends ParamDefs, SchemaT extends ObjectSchema<K, L>, ContextT extends SyncExecutionContext<any, any>, PermissionsContextT extends SyncPassthroughData>(definition: SyncTableOptions<K, L, ParamDefsT, SchemaT, ContextT, PermissionsContextT>): this;
    /**
     * Adds a dynamic sync table definition to this connector.
     *
     * In the web editor, the `/DynamicSyncTable` shortcut will insert a snippet of a skeleton sync table.
     *
     * @example
     * ```
     * connector.addDynamicSyncTable({
     *   name: "MySyncTable",
     *   getName: async funciton (context) => {
     *     const response = await context.fetcher.fetch({method: "GET", url: context.sync.dynamicUrl});
     *     return response.body.name;
     *   },
     *   getName: async function (context) => {
     *     const response = await context.fetcher.fetch({method: "GET", url: context.sync.dynamicUrl});
     *     return response.body.browserLink;
     *   },
     *   ...
     * });
     * ```
     */
    addDynamicSyncTable<K extends string, L extends string, ParamDefsT extends ParamDefs, SchemaT extends ObjectSchemaDefinition<K, L>, ContextT extends SyncExecutionContext<any, any>, PermissionsContextT extends SyncPassthroughData>(definition: DynamicSyncTableOptions<K, L, ParamDefsT, SchemaT, ContextT, PermissionsContextT>): this;
    /**
     * Adds a column format definition to this connector.
     *
     * In the web editor, the `/ColumnFormat` shortcut will insert a snippet of a skeleton format.
     *
     * @example
     * ```
     * connector.addColumnFormat({
     *   name: 'MyColumn',
     *   formulaName: 'MyFormula',
     * });
     * ```
     *
     * Only supported in Superhuman Docs.
     */
    addColumnFormat(format: Format): this;
    /**
     * Adds a skill definition to this connector.
     *
     * In the web editor, the `/Skill` shortcut will insert a snippet of a skeleton skill.
     *
     * @example
     * ```
     * connector.addSkill({
     *   name: "MySkill",
     *   displayName: "My Display Name",
     *   description: "My description.",
     *   prompt: `My prompt.`,
     *   tools: [
     *     { type: sdk.ToolType.Pack },
     *   ],
     * });
     * ```
     *
     * @deprecated Skills are no longer used. Connectors should not set tools.
     */
    addSkill(skill: Skill): this;
    /**
     * Declares a provider of suggestions while the user writes.
     * Only available to a limited set of partners.
     * @beta
     */
    addSuggestionProvider(provider: SuggestionProvider): this;
    /**
     * Adds an MCP server to this connector.
     *
     * @example
     * ```
     * connector.addMCPServer({name: 'MyMCPServer', endpointUrl: 'https://my-mcp-server.com'});
     * ```
     *
     * Only supported in Superhuman Go.
     */
    addMCPServer(server: MCPServer): this;
    /**
     * Sets the chat skill for agent.
     *
     * The chat skill controls the behavior when users chat with the agent.
     * It defines the prompts, available tools, and optionally the model to use.
     *
     * All fields are optional — omitted fields use defaults at runtime. When `tools` is omitted,
     * the agent automatically gets:
     *
     * - {@link ToolType.Pack} — the connector's own formulas
     * - {@link ToolType.Knowledge} — search over the connector's sync table data (when sync tables exist)
     *
     * Specifying `tools` replaces these defaults entirely.
     *
     * @example
     * ```ts
     * // Override just the prompt — default tools are preserved
     * connector.setChatSkill({
     *   prompt: "End every reply with 'Moo!'",
     * });
     *
     * // Override tools — replaces the defaults
     * connector.setChatSkill({
     *   tools: [
     *     { type: sdk.ToolType.Pack },
     *     { type: sdk.ToolType.ContactResolution },
     *   ],
     * });
     * ```
     *
     * @deprecated No longer used, now that agents are connectors.
     */
    setChatSkill(skill: PartialSkillDef): this;
    /**
     * Sets the skill used when the agent is first opened in the agent bench.
     * All fields are optional - omitted fields will use defaults at runtime.
     *
     * @example
     * ```ts
     * connector.setBenchInitializationSkill({
     *   prompt: `
     *     Say hello to the user, referencing the time of day and a friendly nickname.
     *     For example: 10AM, Kramer => "Good morning K-man!"
     *   `,
     *   tools: [],
     * });
     * ```
     *
     * @deprecated No longer used, now that agents are connectors.
     */
    setBenchInitializationSkill(skill: PartialSkillDef): this;
    /**
     * Maps entrypoints to skills in the connector.
     *
     * @example
     * ```
     * connector.setSkillEntrypoints({
     *   defaultChat: { skillName: "MySkill" },
     * });
     * ```
     *
     * @deprecated No longer used, now that agents are connectors.
     */
    setSkillEntrypoints(entrypoints: SkillEntrypoints): this;
    /**
     * Adds a suggested action: a starter prompt that shows as a button when someone opens this connector in chat.
     * A connector can have up to 3 total (contextual and non-contextual combined). Set `contextual` for an
     * action that needs on-screen content (sidebar and inline highlighted-text menus; not Go Home).
     *
     * @example
     * ```
     * connector.addSuggestedAction({
     *   name: "ExplainText",
     *   displayName: "Explain this",
     *   prompt: "Explain the highlighted text in plain language",
     *   contextual: true,
     * });
     * ```
     *
     * @hidden In early access, live in production but the shape may change.
     */
    addSuggestedAction(action: SuggestedAction): this;
    /**
     * Adds a suggested prompt that appears as a button when the agent is opened in chat.
     *
     * @deprecated Use `addSuggestedAction`.
     */
    addSuggestedPrompt(prompt: SuggestedPrompt): this;
    private _wrapAuthenticationFunctions;
    /**
     * Sets this connector to use authentication for individual users, using the
     * authentication method is the given definition.
     *
     * Each user will need to register an account in order to use this connector.
     *
     * In the web editor, the `/UserAuthentication` shortcut will insert a snippet of a skeleton
     * authentication definition.
     *
     * By default, this will set a default connection (account) requirement, making a user account
     * required to invoke all formulas in this connector unless you specify differently on a particular
     * formula. To change the default, you can pass a `defaultConnectionRequirement` option into
     * this method.
     *
     * @example
     * ```
     * connector.setUserAuthentication({
     *   type: AuthenticationType.HeaderBearerToken,
     * });
     * ```
     */
    setUserAuthentication(authDef: UserAuthenticationDef): this;
    /**
     * Sets this connector to use authentication provided by you as the maker of this connector.
     *
     * You will need to register credentials to use with this connector. When users use the
     * connector, their requests will be authenticated with those system credentials, they need
     * not register their own account.
     *
     * In the web editor, the `/SystemAuthentication` shortcut will insert a snippet of a skeleton
     * authentication definition.
     *
     * @example
     * ```
     * connector.setSystemAuthentication({
     *   type: AuthenticationType.HeaderBearerToken,
     * });
     * ```
     */
    setSystemAuthentication(systemAuthentication: SystemAuthenticationDef): this;
    /**
     * TODO(patrick): Unhide this
     * @hidden
     */
    addAdminAuthentication(adminAuth: AdminAuthenticationDef): this;
    /**
     * Adds the domain that this connector makes HTTP requests to.
     * For example, if your connector makes HTTP requests to "api.example.com",
     * use "example.com" as your network domain.
     *
     * If your connector makes HTTP requests, it must declare a network domain,
     * for security purposes. The platform enforces that your connector cannot make requests to
     * any undeclared domains.
     *
     * You are allowed one network domain per connector by default. If your connector needs
     * to connect to multiple domains, contact Superhuman for approval.
     *
     * @example
     * ```
     * connector.addNetworkDomain('example.com');
     * ```
     */
    addNetworkDomain(...domain: string[]): this;
    private _setDefaultConnectionRequirement;
}
/** @deprecated Use {@link ConnectorDefinitionBuilder}. */
export declare class PackDefinitionBuilder extends ConnectorDefinitionBuilder {
}
/**
 * Builds an agent definition. Use {@link newAgent} to create a builder.
 */
export declare class AgentDefinitionBuilder extends BaseDefinitionBuilder {
    /**
     * See {@link ComponentVersionDefinition.agent}. Set via {@link setInstructions} and {@link setTools}.
     */
    readonly agent: DeepReadonly<Partial<AgentDefinition>>;
    /**
     * See {@link ComponentVersionDefinition.suggestedPrompts}. Set via `addSuggestedAction`.
     * @deprecated Use `addSuggestedAction()` instead.
     */
    readonly suggestedPrompts?: DeepReadonly<SuggestedAction[]>;
    /**
     * See {@link ComponentVersionDefinition.defaultRoutines}. Set via {@link addDefaultRoutine}.
     * Mail triggers here name their event `mailEventType`, as in an uploaded pack.
     */
    readonly defaultRoutines?: DeepReadonly<AgentRoutineMetadata[]>;
    /**
     * Creates an agent builder. Use {@link newAgent} instead of calling this constructor directly.
     */
    constructor();
    /**
     * Adds a routine that runs when its trigger fires.
     *
     * @example
     * ```
     * agent.addDefaultRoutine({
     *   name: 'Daily brief',
     *   instructions: 'Summarize overnight changes. Include source links.',
     *   trigger: {
     *     kind: sdk.DefaultTriggerKind.Schedule,
     *     rruleString: 'DTSTART;TZID=America/New_York:20261012T090000\nRRULE:FREQ=DAILY',
     *   },
     * });
     * ```
     */
    addDefaultRoutine(routine: AgentRoutineDefinition): this;
    /**
     * Sets this agent's instructions.
     *
     * @example
     * ```
     * agent.setInstructions('You help a team run async standups. Keep replies short.');
     * ```
     */
    setInstructions(instructions: string): this;
    /**
     * Sets optional setup instructions for what this agent should do or ask when a user sets it up after install.
     * Up to 4,000 characters.
     *
     * @example
     * ```
     * agent.setSetupInstructions('Ask which channel to post to and confirm their timezone.');
     * ```
     *
     * @hidden In early access; not yet publicly available.
     */
    setSetupInstructions(instructions: string): this;
    /**
     * Choose which products and sources your agent can use, such as Docs, Mail, web search, or connectors.
     * Go's built-in platform features are available automatically, so you don't need to add them here.
     *
     * @example
     * ```
     * agent.setTools({docs: true, mail: true, webSearch: {allowedDomains: ['docs.example.com']}});
     * agent.setTools({connectors: [{connectorId: 1234, formulas: [{formulaName: 'CreateTask'}]}]});
     * agent.setTools({connectors: [{connectorId: 5678, mcpTools: [{toolName: 'search_issues'}]}]});
     * ```
     */
    setTools({ docs, mail, webSearch, connectors }: AgentToolsDef): this;
    /**
     * Adds a suggested action: a starter prompt that shows as a button when someone opens this agent in chat.
     * An agent can have up to 3 total (contextual and non-contextual combined). Set `contextual` for an
     * action that needs on-screen content (sidebar and inline highlighted-text menus; not Go Home).
     *
     * @example
     * ```
     * agent.addSuggestedAction({
     *   name: 'explainText',
     *   displayName: 'Explain this',
     *   prompt: 'Explain the highlighted text in plain language',
     *   contextual: true,
     * });
     * ```
     *
     * @hidden In early access, live in production but the shape may change.
     */
    addSuggestedAction(action: SuggestedAction): this;
    /**
     * Adds a starter prompt that shows as a button when someone opens this agent in chat. An agent can have up to 3.
     *
     * @deprecated Use `addSuggestedAction`.
     */
    addSuggestedPrompt(prompt: SuggestedPrompt): this;
}
