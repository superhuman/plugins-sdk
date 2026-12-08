import type {AutocompleteSnippet} from '../types';
import type {Example} from '../types';
import {ExampleCategory} from '../types';
import {ExampleComponent} from '../types';
import {UrlType} from '../types';

export const Snippets: AutocompleteSnippet[] = [
  {
    triggerTokens: ['addFormula:string', 'addStringFormula', 'makeStringFormula', 'StringFormula', 'addFormula'],
    content: 'Adds a formula which will return a text string in the doc.',
    codeFile: './samples/snippets/formula/string_formula.ts',
  },
  {
    triggerTokens: ['addFormula:array', 'addArrayFormula', 'makeArrayFormula', 'ArrayFormula'],
    content: 'Adds a formula which will return a text string in the doc.',
    codeFile: './samples/snippets/formula/array_formula.ts',
  },
  {
    triggerTokens: ['addFormula:boolean', 'addBooleanFormula', 'makeBooleanFormula', 'BooleanFormula'],
    content: 'Adds a formula which will return true or false in the doc.',
    codeFile: './samples/snippets/formula/boolean_formula.ts',
  },
  {
    triggerTokens: ['addFormula:number', 'addNumericFormula', 'makeNumericFormula', 'NumericFormula'],
    content: 'Adds a formula which will return a number in the doc.',
    codeFile: './samples/snippets/formula/numeric_formula.ts',
  },
  {
    triggerTokens: ['addFormula:object', 'addObjectFormula', 'makeObjectFormula', 'ObjectFormula'],
    content: 'Adds a formula which will return an object in the doc.',
    codeFile: './samples/snippets/formula/object_formula.ts',
  },
  {
    triggerTokens: ['addFormula:action', 'addAction', 'addButton'],
    content: 'Adds an action formula which can be used in a button or automation.',
    codeFile: './samples/snippets/formula/action_formula.ts',
  },
  {
    triggerTokens: ['addColumnFormat', 'makeColumnFormat', 'ColumnFormat'],
    content: 'Adds a custom column type that you apply to any column in any table.',
    codeFile: './samples/snippets/column_format.ts',
  },
  {
    triggerTokens: ['card'],
    content: 'Adds a everything you need for a card (schema, formula, and column format).',
    codeFile: './samples/snippets/card.ts',
  },
  {
    triggerTokens: ['setUserAuthentication', 'addUserAuthentication', 'UserAuthentication'],
    content: 'Sets per-user authentication for the connector.',
    codeFile: './samples/snippets/authentication/user.ts',
  },
  {
    triggerTokens: ['setUserAuthentication:Bearer', 'HeaderBearerToken', 'HeaderBearerTokenAuthentication'],
    content: 'Sets per-user authentication for the connector using a bearer token in the Authentication header.',
    codeFile: './samples/snippets/authentication/user_bearer.ts',
  },
  {
    triggerTokens: ['setUserAuthentication:CodaApi', 'CodaApiHeaderBearerToken', 'CodaApiBearerTokenAuthentication'],
    content: 'Sets per-user authentication for the connector, using a Superhuman Docs API token.',
    codeFile: './samples/snippets/authentication/user_superhuman_docs.ts',
  },
  {
    triggerTokens: ['setUserAuthentication:Header', 'CustomHeaderToken', 'CustomHeaderTokenAuthentication'],
    content: 'Sets per-user authentication for the connector, using a token in a custom header.',
    codeFile: './samples/snippets/authentication/user_custom_header.ts',
  },
  {
    triggerTokens: ['setUserAuthentication:Headers', 'MultiHeaderToken', 'MultiHeaderTokenAuthentication'],
    content: 'Sets per-user authentication for the connector, using multiple tokens passed as HTTP headers.',
    codeFile: './samples/snippets/authentication/user_multi_header.ts',
  },
  {
    triggerTokens: ['setUserAuthentication:Custom', 'Custom', 'CustomAuthentication'],
    content: 'Sets per-user authentication for the connector, using a set of custom tokens.',
    codeFile: './samples/snippets/authentication/user_custom.ts',
  },
  {
    triggerTokens: ['setUserAuthentication:QueryParams', 'MultiQueryParamToken', 'MultiQueryParamTokenAuthentication'],
    content: 'Sets per-user authentication for the connector, using multiple tokens passed in URL query parameters.',
    codeFile: './samples/snippets/authentication/user_multi_query_param.ts',
  },
  {
    triggerTokens: ['setUserAuthentication:OAuth2', 'OAuth2', 'OAuth2Authentication', 'authorization_code'],
    content: 'Sets per-user, OAuth2 authentication for the connector using the Authorization Code flow.',
    codeFile: './samples/snippets/authentication/user_oauth2.ts',
  },
  {
    triggerTokens: ['setUserAuthentication:OAuth2DCR', 'DCR', 'useDynamicClientRegistration'],
    content: 'Sets per-user, OAuth2 authentication for the connector using dynamic client registration.',
    codeFile: './samples/snippets/authentication/user_oauth2_dcr.ts',
  },
  {
    triggerTokens: ['setUserAuthentication:OAuth2ClientCredentials'],
    content: 'Sets per-user, OAuth2 authentication for the connector using the Client Credentials flow.',
    codeFile: './samples/snippets/authentication/user_oauth2_client_credentials.ts',
  },
  {
    triggerTokens: ['setUserAuthentication:QueryParam', 'QueryParamToken', 'QueryParamTokenAuthentication'],
    content: 'Sets per-user authentication for the connector, using a token passed in a URL query parameter.',
    codeFile: './samples/snippets/authentication/user_query_param.ts',
  },
  {
    triggerTokens: ['setUserAuthentication:WebBasic', 'WebBasic', 'WebBasicAuthentication'],
    content:
      'Sets per-user authentication for the connector, using a username and password passed in the Authorization header.',
    codeFile: './samples/snippets/authentication/user_web_basic.ts',
  },
  {
    triggerTokens: ['setSystemAuthentication', 'addSystemAuthentication', 'SystemAuthentication'],
    content: 'Sets system-wide authentication for the connector.',
    codeFile: './samples/snippets/authentication/system.ts',
  },
  {
    triggerTokens: ['setSystemAuthentication:Bearer'],
    content: 'Sets system-wide authentication for the connector using a bearer token in the Authentication header.',
    codeFile: './samples/snippets/authentication/system_bearer.ts',
  },
  {
    triggerTokens: ['setSystemAuthentication:Header'],
    content: 'Sets system-wide authentication for the connector, using a token in a custom header.',
    codeFile: './samples/snippets/authentication/system_custom_header.ts',
  },
  {
    triggerTokens: ['setSystemAuthentication:Custom'],
    content: 'Sets system-wide authentication for the connector, using a set of custom tokens.',
    codeFile: './samples/snippets/authentication/system_custom.ts',
  },
  {
    triggerTokens: ['setSystemAuthentication:QueryParams'],
    content: 'Sets system-wide authentication for the connector, using multiple tokens passed in URL query parameters.',
    codeFile: './samples/snippets/authentication/system_multi_query_param.ts',
  },
  {
    triggerTokens: [
      'setSystemAuthentication:OAuth2ClientCredentials',
      'OAuth2ClientCredentials',
      'OAuth2ClientCredentialsAuthentication',
      'client_credentials',
    ],
    content: 'Sets system-wide, OAuth2 authentication for the connector using the Client Credentials flow.',
    codeFile: './samples/snippets/authentication/system_oauth2_client_credentials.ts',
  },
  {
    triggerTokens: ['setSystemAuthentication:QueryParam'],
    content: 'Sets system-wide authentication for the connector, using a token passed in a URL query parameter.',
    codeFile: './samples/snippets/authentication/system_query_param.ts',
  },
  {
    triggerTokens: ['setSystemAuthentication:WebBasic'],
    content:
      'Sets system-wide authentication for the connector, using a username and password passed in the Authorization header.',
    codeFile: './samples/snippets/authentication/user_web_basic.ts',
  },
  {
    triggerTokens: ['addNetworkDomain', 'makeNetworkDomain', 'NetworkDomain'],
    content: 'Allows the connector to make requests to listed domains.',
    codeFile: './samples/snippets/network_domain.ts',
  },
  {
    triggerTokens: ['makeParameter:string', 'makeStringParameter', 'addStringParameter', 'StringParameter'],
    content: 'Creates a string parameter.',
    codeFile: './samples/snippets/parameter/string_parameter.ts',
  },
  {
    triggerTokens: ['makeParameter:boolean', 'makeBooleanParameter', 'addBooleanParameter', 'BooleanParameter'],
    content: 'Creates a boolean parameter.',
    codeFile: './samples/snippets/parameter/boolean_parameter.ts',
  },
  {
    triggerTokens: ['makeParameter:date', 'makeDateParameter', 'addDateParameter', 'DateParameter'],
    content: 'Creates a date parameter.',
    codeFile: './samples/snippets/parameter/date_parameter.ts',
  },
  {
    triggerTokens: ['makeParameter:html', 'makeHtmlParameter', 'addHtmlParameter', 'HtmlParameter'],
    content: 'Creates a html parameter.',
    codeFile: './samples/snippets/parameter/html_parameter.ts',
  },
  {
    triggerTokens: ['makeParameter:image', 'makeImageParameter', 'addImageParameter', 'ImageParameter'],
    content: 'Creates an image parameter.',
    codeFile: './samples/snippets/parameter/image_parameter.ts',
  },
  {
    triggerTokens: ['makeParameter:file', 'makeFileParameter', 'addFileParameter', 'FileParameter'],
    content: 'Creates a file parameter.',
    codeFile: './samples/snippets/parameter/file_parameter.ts',
  },
  {
    triggerTokens: ['makeParameter:number', 'makeNumberParameter', 'addNumberParameter', 'NumberParameter'],
    content: 'Creates a number parameter.',
    codeFile: './samples/snippets/parameter/number_parameter.ts',
  },
  {
    triggerTokens: [
      'makeParameter:string[]',
      'makeStringArrayParameter',
      'addStringArrayParameter',
      'StringArrayParameter',
    ],
    content: 'Creates a string array parameter.',
    codeFile: './samples/snippets/parameter/array/string_array_parameter.ts',
  },
  {
    triggerTokens: [
      'makeParameter:boolean[]',
      'makeBooleanArrayParameter',
      'addBooleanArrayParameter',
      'BooleanArrayParameter',
    ],
    content: 'Creates a boolean array parameter.',
    codeFile: './samples/snippets/parameter/array/boolean_array_parameter.ts',
  },
  {
    triggerTokens: ['makeParameter:date[]', 'makeDateArrayParameter', 'addDateArrayParameter', 'DateArrayParameter'],
    content: 'Creates a date array parameter.',
    codeFile: './samples/snippets/parameter/array/date_array_parameter.ts',
  },
  {
    triggerTokens: ['makeParameter:html[]', 'makeHtmlArrayParameter', 'addHtmlArrayParameter', 'HtmlArrayParameter'],
    content: 'Creates a html array parameter.',
    codeFile: './samples/snippets/parameter/array/html_array_parameter.ts',
  },
  {
    triggerTokens: [
      'makeParameter:image[]',
      'makeImageArrayParameter',
      'addImageArrayParameter',
      'ImageArrayParameter',
    ],
    content: 'Creates a image array parameter.',
    codeFile: './samples/snippets/parameter/array/image_array_parameter.ts',
  },
  {
    triggerTokens: [
      'makeParameter:number[]',
      'makeNumberArrayParameter',
      'addNumberArrayParameter',
      'NumberArrayParameter',
    ],
    content: 'Creates a number array parameter.',
    codeFile: './samples/snippets/parameter/array/number_array_parameter.ts',
  },
  {
    triggerTokens: ['addSyncTable', 'addSyncTable', 'SyncTable', 'Knowledge'],
    content: 'Adds a sync table.',
    codeFile: './samples/snippets/sync_table.ts',
  },
  {
    triggerTokens: ['addDynamicSyncTable', 'makeDynamicSyncTable', 'DynamicSyncTable'],
    content: 'Adds a dynamic sync table.',
    codeFile: './samples/snippets/dynamic_sync_table.ts',
  },
  {
    triggerTokens: ['makeObjectSchema', 'addObjectSchema', 'ObjectSchema'],
    content: 'Creates an object schema definition.',
    codeFile: './samples/snippets/schema/object_schema.ts',
  },
  {
    triggerTokens: ['makeObjectSchema:sync'],
    content: 'Creates an object schema definition for a sync table.',
    codeFile: './samples/snippets/schema/object_schema_sync.ts',
  },
  {
    triggerTokens: ['makeObjectSchema:card'],
    content: 'Creates an object schema definition for a card.',
    codeFile: './samples/snippets/schema/object_schema_card.ts',
  },
  {
    triggerTokens: ['fetch:get'],
    content: 'Fetches data from an API.',
    codeFile: './samples/snippets/fetcher/get.ts',
  },
  {
    triggerTokens: ['fetch:post'],
    content: 'Send data to an API.',
    codeFile: './samples/snippets/fetcher/post.ts',
  },
  {
    triggerTokens: ['addMcpServer', 'McpServer', 'MCP'],
    content: 'Adds an MCP server.',
    codeFile: './samples/snippets/mcp/add_mcp_server.ts',
  },
  {
    triggerTokens: ['setTools'],
    content: 'Sets the tools and connectors the agent can use.',
    codeFile: './samples/snippets/agents/set_tools.ts',
  },
  {
    triggerTokens: ['addDefaultRoutine', 'addDefaultRoutine:whileWriting', 'WhileWriting'],
    content: 'Adds a while-writing routine that can comment on or rewrite text.',
    codeFile: './samples/snippets/agents/routine_while_writing.ts',
  },
  {
    triggerTokens: ['addDefaultRoutine:schedule', 'Schedule'],
    content: 'Adds a routine that runs on a schedule.',
    codeFile: './samples/snippets/agents/routine_schedule.ts',
  },
  {
    triggerTokens: ['addDefaultRoutine:mail', 'Mail'],
    content: 'Adds a routine that runs when a Mail message is received or sent.',
    codeFile: './samples/snippets/agents/routine_mail.ts',
  },
  {
    triggerTokens: ['addDefaultRoutine:slack', 'Slack'],
    content: 'Adds a routine that runs when a Slack message contains a keyword.',
    codeFile: './samples/snippets/agents/routine_slack.ts',
  },
  {
    triggerTokens: ['addSuggestedPrompt', 'suggestedPrompt', 'SuggestedPrompt'],
    content: 'Adds a suggested prompt that appears as a button in chat.',
    codeFile: './samples/snippets/agents/suggested_prompt.ts',
  },
];

export const Examples: Example[] = [
  {
    name: 'Column formats',
    description: 'Examples that show how to create a column format.',
    icon: 'material/table-column',
    category: ExampleCategory.Topic,
    component: ExampleComponent.Connector,
    triggerTokens: ['addColumnFormat'],
    contentFile: './samples/packs/column-format/README.md',
    linkData: {
      type: UrlType.SdkReferencePath,
      url: '/connectors/features/column-formats',
    },
    exampleSnippets: [
      {
        name: 'Template',
        content: 'The basic structure of a column format.',
        codeFile: './samples/snippets/column_format.ts',
      },
      {
        name: 'Text (Reverse)',
        content: 'A column format that formats text. This sample displays the text in the cell in reverse.',
        codeFile: './samples/packs/column-format/reverse.ts',
      },
      {
        name: 'Text (Roman Numeral)',
        content:
          'A column format that formats a number as text. This sample displays the number in the cell as a Roman numeral.',
        codeFile: './samples/packs/column-format/roman_numeral.ts',
      },
      {
        name: 'Text (Progress Bar)',
        content:
          'A column format that formats a number as graphic. This sample displays the number in the cell as a progress bar.',
        codeFile: './samples/packs/column-format/progress_bar.ts',
      },
      {
        name: 'Image (Cats)',
        content:
          'A column format that formats text as an image. This sample displays the text in the cell as an overlay on a random image of a cat.',
        codeFile: './samples/packs/cats/column_format.ts',
      },
      {
        name: 'Rich data (Todoist)',
        content:
          'A column format that formats a URL as rich data. This sample displays the URL of the Todoist task in the cell as a rich data chip.',
        codeFile: './samples/packs/todoist/column_format.ts',
      },
    ],
  },
  {
    name: 'Authentication',
    description: 'Examples that show how to authenticate with an API.',
    icon: 'material/account-key',
    category: ExampleCategory.Topic,
    component: ExampleComponent.Connector,
    triggerTokens: ['setSystemAuthentication', 'setUserAuthentication'],
    contentFile: './samples/packs/authentication/README.md',
    linkData: {
      type: UrlType.SdkReferencePath,
      url: '/connectors/features/authentication',
    },
    exampleSnippets: [
      {
        name: 'Authorization header',
        content:
          'Authentication that passes a long-lived token in the Authorization header using the "Bearer" scheme. This sample connects to the Todoist API.',
        codeFile: './samples/packs/todoist/auth_bearer.ts',
      },
      {
        name: 'Custom header',
        content: 'Authentication that passes a long-lived token in a custom header. This sample connects to RapidAPI.',
        codeFile: './samples/packs/authentication/rapidapi.ts',
      },
      {
        name: 'Multiple headers',
        content:
          'Authentication that passes multiple long-lived tokens in HTTP headers. This sample connects to the Copper API.',
        codeFile: './samples/packs/authentication/copper.ts',
      },
      {
        name: 'Query parameter',
        content:
          'Authentication that passes a long-lived token in a query parameter. This sample connects to the Giphy API.',
        codeFile: './samples/packs/authentication/giphy.ts',
      },
      {
        name: 'Multiple query parameters',
        content:
          'Authentication that passes multiple long-lived tokens in query parameters. This sample connects to the Smarty API.',
        codeFile: './samples/packs/authentication/smarty.ts',
      },
      {
        name: 'Custom tokens',
        content:
          'Authentication that passes any number of custom tokens in the URL, headers, or request body. This sample connects to the Vonage SMS API.',
        codeFile: './samples/packs/authentication/vonage.ts',
      },
      {
        name: 'Username and password',
        content:
          'Authentication that passes a username and password in the Authorization header using the "Basic" scheme. This sample connects to the Twilio API.',
        codeFile: './samples/packs/authentication/twilio.ts',
      },
      {
        name: 'Superhuman Docs API token',
        content:
          'Authentication optimized for connecting to the Superhuman Docs API, which is a token passed in the Authorization header.',
        codeFile: './samples/packs/authentication/superhuman_docs.ts',
      },
      {
        name: 'AWS Signature Version 4',
        content:
          'Authentication that supports Amazon Web Services (AWS), using an access key and secret. This sample connects to the S3 service.',
        codeFile: './samples/packs/authentication/aws.ts',
      },
      {
        name: 'OAuth2',
        content:
          'Authentication that uses the Authorization Code OAuth2 flow. This sample connects to the Todoist API.',
        codeFile: './samples/packs/todoist/auth_oauth2.ts',
      },
      {
        name: 'OAuth2 client credentials',
        content:
          "Authentication that uses the Client Credentials OAuth2 flow. This sample connects to Blizzard's Battle.net APIs.",
        codeFile: './samples/packs/authentication/battlenet.ts',
      },
      {
        name: 'Manual endpoint',
        content:
          'Authentication that requires users to enter the endpoint URL for their account. This sample connects to the Okta API.',
        codeFile: './samples/packs/authentication/okta.ts',
      },
      {
        name: 'Automatic endpoint',
        content:
          'Authentication that automatically determines the account-specific endpoint URL during the OAuth2 flow. This sample connects to the Salesforce API.',
        codeFile: './samples/packs/authentication/salesforce.ts',
      },
      {
        name: 'User-selected endpoint',
        content:
          'Authentication that presents a list of endpoints to the user for them to select one. This sample connects to the Jira API.',
        codeFile: './samples/packs/authentication/jira.ts',
      },
    ],
  },
  {
    name: 'Dynamic sync tables',
    description: 'Examples that show how to create a dynamic sync table.',
    icon: 'material/cloud-sync-outline',
    category: ExampleCategory.Topic,
    component: ExampleComponent.Connector,
    triggerTokens: ['addDynamicSyncTable'],
    contentFile: './samples/packs/dynamic-sync-table/README.md',
    linkData: {
      type: UrlType.SdkReferencePath,
      url: '/connectors/features/sync-tables/dynamic',
    },
    exampleSnippets: [
      {
        name: 'Template',
        content: '',
        codeFile: './samples/snippets/dynamic_sync_table.ts',
      },
      {
        name: 'With URL list',
        content:
          'A sync table that presents a list of URLs to select from. This sample shows responses to a Typeform form.',
        codeFile: './samples/packs/dynamic-sync-table/typeform.ts',
      },
      {
        name: 'With grouped URL list',
        content:
          'A sync table that presents a list of URLs to select from, grouped into folders. This sample shows data from Open Data NY (data.ny.gov), which is powered by Socrata.',
        codeFile: './samples/packs/dynamic-sync-table/open_data_ny.ts',
      },
    ],
  },
  {
    name: 'Formulas',
    description: 'Examples that show how to create a formula.',
    icon: 'material/function',
    category: ExampleCategory.Topic,
    component: ExampleComponent.Connector,
    triggerTokens: ['addFormula'],
    contentFile: './samples/packs/formula/README.md',
    linkData: {
      type: UrlType.SdkReferencePath,
      url: '/connectors/features/formulas',
    },
    exampleSnippets: [
      {
        name: 'Template',
        content:
          'The basic structure of a formula. This sample takes in a single string parameter and returns a string result.',
        codeFile: './samples/snippets/formula/string_formula.ts',
      },
      {
        name: 'Image result',
        content:
          'A formula that returns an image. This sample gets a random cat image with an optional text overlay or filter applied.',
        codeFile: './samples/packs/cats/formula.ts',
      },
      {
        name: 'Rich data result',
        content:
          'A formula that returns rich data (a schema). This sample gets information about a task in the Todoist application.',
        codeFile: './samples/packs/todoist/formula.ts',
      },
      {
        name: 'With examples',
        content:
          'A formula that includes examples of how to use it. This sample formats text to look like screaming, with a optional parameters to override how many exclamation points to use and an alternate character to use.',
        codeFile: './samples/packs/parameter/scream.ts',
      },
    ],
  },
  {
    name: 'Actions',
    description: 'Examples that show how to create an action formula, for use in a button or automation.',
    icon: 'material/cursor-default-click-outline',
    category: ExampleCategory.Topic,
    component: ExampleComponent.Connector,
    triggerTokens: ['isAction'],
    contentFile: './samples/packs/action/README.md',
    linkData: {
      type: UrlType.SdkReferencePath,
      url: '/connectors/features/actions',
    },
    exampleSnippets: [
      {
        name: 'Template',
        content:
          'The basic structure of an action. This sample takes in a single string parameter and returns the string "OK" when the action is complete.',
        codeFile: './samples/snippets/formula/action_formula.ts',
      },
      {
        name: 'Random value',
        content: 'A formula that returns a random value. This sample rolls virtual dice and returns the results.',
        codeFile: './samples/packs/action/dice.ts',
      },
      {
        name: 'Post to API',
        content: 'A formula that posts data to an external API. This sample creates a new task in the Todoist app.',
        codeFile: './samples/packs/todoist/action.ts',
      },
      {
        name: 'Update row in sync table',
        content:
          'A formula that updates an item on the server, and the existing row in a sync table if it exists. This sample updates the name of a task in the Todoist app.',
        codeFile: './samples/packs/todoist/update.ts',
      },
    ],
  },
  {
    name: 'Parameters',
    description: 'Examples that show how to accept parameters from the user.',
    icon: 'material/format-textbox',
    category: ExampleCategory.Topic,
    component: ExampleComponent.Connector,
    triggerTokens: ['makeParameter'],
    contentFile: './samples/packs/parameter/README.md',
    linkData: {
      type: UrlType.SdkReferencePath,
      url: '/connectors/features/parameters',
    },
    exampleSnippets: [
      {
        name: 'Template',
        content: 'The basic structure of a parameter. This sample is for a string parameter.',
        codeFile: './samples/snippets/parameter/string_parameter.ts',
      },
      {
        name: 'No parameters',
        content: 'A formula without any parameters. This sample returns the name of the current day of the week.',
        codeFile: './samples/packs/parameter/weekday.ts',
      },
      {
        name: 'String parameter',
        content: 'A formula that takes plain text as a parameter. This sample returns a greeting to the name provided.',
        codeFile: './samples/packs/hello_world/minimal.ts',
      },
      {
        name: 'Number parameter',
        content:
          'A formula that takes a number as a parameter. This sample converts a number of slices of pizza into a percentage eaten.',
        codeFile: './samples/packs/data-type/pizza_eaten.ts',
      },
      {
        name: 'Date parameter',
        content:
          'A formula that takes a date as a parameter. This sample determines if the year of a given date would make for good New Years Eve glasses (has two or more zeros).',
        codeFile: './samples/packs/dates/nye_glasses.ts',
      },
      {
        name: 'Image parameter',
        content: 'A formula that takes an image as a parameter. This sample returns the file size of an image.',
        codeFile: './samples/packs/image/file_size.ts',
      },
      {
        name: 'Array parameter',
        content:
          'A formula that takes a string array as a parameter. This sample returns the longest string in the list.',
        codeFile: './samples/packs/parameter/longest.ts',
      },
      {
        name: 'Sparse array parameter',
        content:
          'A formula that takes sparse number arrays as a parameter, useful when passing table columns. This sample returns the total cost for an order of items.',
        codeFile: './samples/packs/parameter/total_cost.ts',
      },
      {
        name: 'Optional parameters',
        content:
          'A formula with some required and some optional parameters. This sample formats text to look like screaming, with a optional parameters to override how many exclamation points to use and an alternate character to use.',
        codeFile: './samples/packs/parameter/scream.ts',
      },
      {
        name: 'Parameter suggested value',
        content:
          'A formula with a parameter that defines a suggested value. This sample rolls virtual dice and returns the results.',
        codeFile: './samples/packs/action/dice.ts',
      },
      {
        name: 'Variable argument parameters',
        content:
          'A formula that accepts a variable number of arguments. This sample draws a simple diagram using text, with an unknown number of arrow labels and steps.',
        codeFile: './samples/packs/parameter/steps.ts',
      },
      {
        name: 'Reusing parameters',
        content:
          'A connector that reuses a parameter across multiple formulas. This sample includes mathematical formulas that operate on a list of numbers.',
        codeFile: './samples/packs/math/math.ts',
      },
      {
        name: 'Parameter validation',
        content:
          'A connector with a sync table that validates parameter values. This sample includes a table of D&D spells that can be filtered using parameters.',
        codeFile: './samples/packs/parameter/spells.ts',
      },
    ],
  },
  {
    name: 'Autocomplete',
    description: 'Examples that show how to provide autocomplete options for a parameter.',
    icon: 'material/form-dropdown',
    category: ExampleCategory.Topic,
    component: ExampleComponent.Connector,
    triggerTokens: ['autocomplete'],
    contentFile: './samples/packs/autocomplete/README.md',
    linkData: {
      type: UrlType.SdkReferencePath,
      url: '/connectors/features/parameters/autocomplete',
    },
    exampleSnippets: [
      {
        name: 'Simple autocomplete',
        content:
          'A formula with a parameter that provides autocomplete for acceptable values. This sample returns the noise that an animal makes, for a limited set of animals.',
        codeFile: './samples/packs/autocomplete/animal_noise.ts',
      },
      {
        name: 'Dynamic autocomplete',
        content:
          'A formula with a parameter that provides autocomplete for acceptable values, where the options are pulled dynamically from an API. This sample returns the price for a board game listed on the site Board Game Atlas.',
        codeFile: './samples/packs/autocomplete/board_game_atlas.ts',
      },
      {
        name: 'Autocomplete on previous parameter',
        content:
          'A formula with a parameter that provides autocomplete for acceptable values, where the options depend on the value of a previous parameter. This sample generates a greeting in either English or Spanish.',
        codeFile: './samples/packs/autocomplete/greeting.ts',
      },
      {
        name: 'Autocomplete on vararg key-value pairs',
        content:
          'A formula with vararg parameters that represent key-value pairs, which provides autocomplete for available keys and for acceptable values based on the selected key. This sample generates a fictitious ice cream order. Note: This technique will not work when using vararg parameters in the builder UIs.',
        codeFile: './samples/packs/autocomplete/ice_cream.ts',
      },
    ],
  },
  {
    name: 'Sync tables',
    description: 'Examples that show how to create a sync table.',
    icon: 'material/table-sync',
    category: ExampleCategory.Topic,
    component: ExampleComponent.Connector,
    triggerTokens: ['addSyncTable'],
    contentFile: './samples/packs/sync-table/README.md',
    linkData: {
      type: UrlType.SdkReferencePath,
      url: '/connectors/features/sync-tables',
    },
    exampleSnippets: [
      {
        name: 'Template',
        content: 'The basic structure of a sync table.',
        codeFile: './samples/snippets/sync_table.ts',
      },
      {
        name: 'With parameter',
        content: 'A sync table that uses a parameter. This sample syncs the list of emojis.',
        codeFile: './samples/packs/sync-table/emojis.ts',
      },
      {
        name: 'With continuation',
        content:
          'A sync table that uses continuations to sync data using multiple executions. This sample syncs the spells available in Dungeons and Dragons.',
        codeFile: './samples/packs/dnd/sync_table.ts',
      },
      {
        name: 'With authentication',
        content:
          "A sync table that pulls from an API using authentication. This sample syncs the tasks from a user's Todoist account.",
        codeFile: './samples/packs/todoist/sync_table.ts',
      },
      {
        name: 'With row references',
        content:
          "A sync table that contains a reference to a row in another sync table. This sample syncs the tasks from a user's Todoist account.",
        codeFile: './samples/packs/todoist/reference.ts',
      },
      {
        name: 'With indexing',
        content:
          'Demonstrates how to index PDF content and contacts. This sample syncs information from the NY Senate API.',
        codeFile: './samples/packs/sync-table/ny_senate.ts',
      },
    ],
  },
  {
    name: 'Fetcher',
    description: 'Examples that show how to fetch data from an external source.',
    icon: 'fontawesome/solid/cloud-arrow-down',
    category: ExampleCategory.Topic,
    component: ExampleComponent.Connector,
    triggerTokens: ['fetch'],
    contentFile: './samples/packs/fetcher/README.md',
    linkData: {
      type: UrlType.SdkReferencePath,
      url: '/connectors/features/fetcher',
    },
    exampleSnippets: [
      {
        name: 'Template (GET)',
        content: 'The basic structure of a GET request.',
        codeFile: './samples/snippets/fetcher/get.ts',
      },
      {
        name: 'Template (POST)',
        content: 'The basic structure of a JSON POST request.',
        codeFile: './samples/snippets/fetcher/post.ts',
      },
      {
        name: 'Fetch JSON',
        content: 'A formula that gets a JSON value. This sample generates random bacon-themed Lorem Ipsum text.',
        codeFile: './samples/packs/fetcher/bacon_ipsum.ts',
      },
      {
        name: 'Fetch binary data',
        content: 'A formula that fetches binary data. This sample gets image data and calculates the file size.',
        codeFile: './samples/packs/image/file_size.ts',
      },
      {
        name: 'GraphQL query',
        content: 'A sync table that queries a GraphQL API. This sample lists the products in a mock online store.',
        codeFile: './samples/packs/fetcher/mock_shop.ts',
      },
      {
        name: 'Send form-encoded data',
        content:
          'An action formula that sends application/x-www-form-urlencoded data. This sample uploads an image to Imgur.',
        codeFile: './samples/packs/fetcher/imgur.ts',
      },
    ],
  },
  {
    name: 'Data types',
    description: 'Examples that show how to return values of various data types.',
    icon: 'material/order-alphabetical-ascending',
    category: ExampleCategory.Topic,
    component: ExampleComponent.Connector,
    triggerTokens: ['resultType', 'type'],
    contentFile: './samples/packs/data-type/README.md',
    linkData: {
      type: UrlType.SdkReferencePath,
      url: '/connectors/features/data-types',
    },
    exampleSnippets: [
      {
        name: 'Template (String)',
        content: 'The basic structure of a formula that returns a string.',
        codeFile: './samples/snippets/formula/string_formula.ts',
      },
      {
        name: 'Template (Number)',
        content: 'The basic structure of a formula that returns a number.',
        codeFile: './samples/snippets/formula/numeric_formula.ts',
      },
      {
        name: 'Template (Boolean)',
        content: 'The basic structure of a formula that returns a boolean.',
        codeFile: './samples/snippets/formula/boolean_formula.ts',
      },
      {
        name: 'Template (Array)',
        content: 'The basic structure of a formula that returns an array.',
        codeFile: './samples/snippets/formula/array_formula.ts',
      },
      {
        name: 'Template (Object)',
        content: 'The basic structure of a formula that returns an object.',
        codeFile: './samples/snippets/formula/object_formula.ts',
      },
      {
        name: 'Percent',
        content:
          'A formula that returns a number formatted as a percent value. This sample converts a number of slices of pizza into a percentage eaten.',
        codeFile: './samples/packs/data-type/pizza_eaten.ts',
      },
      {
        name: 'Currency',
        content:
          'A formula that returns a number formatted as a currency value. This sample converts from another currency to US dollars.',
        codeFile: './samples/packs/data-type/to_usd.ts',
      },
      {
        name: 'Date and time',
        content:
          'A formula that returns a date and time, passed as a string. This sample adds five minutes onto the given date and time.',
        codeFile: './samples/packs/dates/five_mins_late.ts',
      },
      {
        name: 'Markdown',
        content:
          'A formula that returns markdown content. This sample returns the contents of the README.md file from a GitHub repository.',
        codeFile: './samples/packs/data-type/readme.ts',
      },
      {
        name: 'HTML',
        content:
          'A formula that returns HTML content. This sample returns HTML with every word of the input string bolded.',
        codeFile: './samples/packs/data-type/alt_bold.ts',
      },
      {
        name: 'Embed',
        content:
          'A formula that a URL to embed. This sample returns an embed of the infamous YouTube video for "Never Gonna Give You Up" by Rick Astley.',
        codeFile: './samples/packs/data-type/rick_roll.ts',
      },
      {
        name: 'Image',
        content: 'A formula that returns an image, as a reference. This sample returns a random photo of a cat.',
        codeFile: './samples/packs/cats/formula.ts',
      },
    ],
  },
  {
    name: 'Schemas',
    description: 'Examples that show how to define a schema, to represent rich objects.',
    icon: 'material/format-list-group',
    category: ExampleCategory.Topic,
    component: ExampleComponent.Connector,
    triggerTokens: ['makeSchema', 'makeObjectSchema'],
    contentFile: './samples/packs/schema/README.md',
    linkData: {
      type: UrlType.SdkReferencePath,
      url: '/connectors/features/schemas',
    },
    exampleSnippets: [
      {
        name: 'Template (Object Schema)',
        content: 'The basic structure of an object schema.',
        codeFile: './samples/snippets/schema/object_schema.ts',
      },
      {
        name: 'For formula',
        content:
          'An object schema used by a formula. This sample defines the schema for information about the daylight at a given location.',
        codeFile: './samples/packs/daylight/schema.ts',
      },
      {
        name: 'For sync table',
        content:
          'An object schema used by a sync table. This sample defines the schema for the information about a spell in Dungeons and Dragons.',
        codeFile: './samples/packs/dnd/schema.ts',
      },
      {
        name: 'With self-reference',
        content:
          'An object schema used by a sync table, that includes a row reference to itself. This sample defines the schema for a task in Todoist, where tasks can have parent tasks.',
        codeFile: './samples/packs/todoist/schema.ts',
      },
    ],
  },
  {
    name: 'Dates and times',
    description: 'Examples that show how to work with dates and times.',
    icon: 'material/calendar-clock',
    category: ExampleCategory.Topic,
    component: ExampleComponent.Connector,
    triggerTokens: ['Date', 'Time', 'DateTime'],
    contentFile: './samples/packs/dates/README.md',
    linkData: {
      type: UrlType.SdkReferencePath,
      url: '/connectors/features/timezones',
    },
    exampleSnippets: [
      {
        name: 'Local date',
        content:
          "A formula that requires getting a date in the document's timezone. This sample determines if the year of a given date would make for good New Years Eve glasses (has two or more zeros).",
        codeFile: './samples/packs/dates/nye_glasses.ts',
      },
      {
        name: 'Local time',
        content:
          'A formula that requires getting a time in the document\'s timezone. This sample shows a time using the military format (ex: "0900 hours").',
        codeFile: './samples/packs/dates/military_time.ts',
      },
      {
        name: 'Local date and time',
        content:
          "A formula that requires getting a date and time in the document's timezone. This sample determines if all of the digits are the same (ex: 1/1/11 1:11).",
        codeFile: './samples/packs/dates/same_digit.ts',
      },
      {
        name: 'Send to API',
        content:
          'A formula that requires sending a date to an API. This sample use the Calendarific API to get the holidays on a given date.',
        codeFile: './samples/packs/dates/holidays.ts',
      },
      {
        name: 'Time math',
        content: 'A formula that computes a relative time. This sample adds five minutes onto an input date and time.',
        codeFile: './samples/packs/dates/five_mins_late.ts',
      },
    ],
  },
  {
    name: 'Images & files',
    description: 'Examples that show how to work with images and files.',
    icon: 'material/image',
    category: ExampleCategory.Topic,
    component: ExampleComponent.Connector,
    triggerTokens: ['ImageReference', 'ImageAttachment', 'Image', 'ImageArray', 'File', 'Attachment'],
    contentFile: './samples/packs/image/README.md',
    linkData: {
      type: UrlType.SdkReferencePath,
      url: '/connectors/features/images',
    },
    exampleSnippets: [
      {
        name: 'Image parameter',
        content: 'A formula that takes an image as a parameter. This sample returns the file size of an image.',
        codeFile: './samples/packs/image/file_size.ts',
      },
      {
        name: 'Image result',
        content: 'A formula that return an external image. This sample returns a random photo of a cat.',
        codeFile: './samples/packs/cats/formula.ts',
      },
      {
        name: 'Image result from temporary URL',
        content:
          'A formula that returns an image uploaded to `temporaryBlobStorage`. This sample returns a random avatar using an API that returns SVG code used to generate an avatar. You could also imagine procedurally generating a SVG or image in your connector code and uploading it to `temporaryBlobStorage`.',
        codeFile: './samples/packs/image/boring_avatar.ts',
      },
      {
        name: 'Upload images',
        content:
          'An action that downloads images from Superhuman Docs and uploads them to another service. This sample uploads a list of files to Google Photos.',
        codeFile: './samples/packs/image/google_photos.ts',
      },
      {
        name: 'Attach image data',
        content:
          'A sync table that includes images sourced from raw data. This sample syncs files from Dropbox, including their thumbnail images.',
        codeFile: './samples/packs/image/dropbox.ts',
      },
      {
        name: 'Attach private images',
        content:
          'A sync table that includes images sourced from private URLs. This sample syncs files from Google Drive, including their thumbnail images.',
        codeFile: './samples/packs/image/google_drive.ts',
      },
      {
        name: 'Generated SVG',
        content:
          'A formula that generated an SVG, and returns it as a data URI. This sample generates an image from the text provided.',
        codeFile: './samples/packs/image/text_to_image.ts',
      },
      {
        name: 'Dark mode SVG',
        content:
          'A formula that generates an SVG that adapts if dark mode is enabled. This sample generates an image with static text, which changes color when dark mode is enabled.',
        codeFile: './samples/packs/image/hello_dark_mode.ts',
      },
      {
        name: 'File parameter',
        content: 'A formula that takes an file as a parameter. This sample uploads the file to an AWS S3 bucket.',
        codeFile: './samples/packs/image/aws_s3.ts',
      },
    ],
  },
  {
    name: 'API setup',
    description: 'Examples that show how to configure a connector to connect to various popular APIs.',
    icon: 'material/api',
    category: ExampleCategory.Topic,
    component: ExampleComponent.Connector,
    triggerTokens: [],
    contentFile: './samples/packs/apis/README.md',
    linkData: {
      type: UrlType.SamplePage,
    },
    exampleSnippets: [
      {
        name: 'Asana',
        content: 'The Asana API uses OAuth2 to authenticate users, and requires the use of PKCE.',
        codeFile: './samples/packs/apis/asana.ts',
      },
      {
        name: 'AWS S3',
        content: 'The Amazon Web Services (AWS) S3 service uses their custom signature method.',
        codeFile: './samples/packs/authentication/aws.ts',
      },
      {
        name: 'Battle.net',
        content: "Blizzard's Battle.net APIs use the Client Credentials OAuth2 flow.",
        codeFile: './samples/packs/authentication/battlenet.ts',
      },
      {
        name: 'Board Game Atlas',
        content: 'The Board Game Atlas API requires the developer to provide their client ID as query parameter.',
        codeFile: './samples/packs/apis/board_game_atlas.ts',
      },
      {
        name: 'ClickUp',
        content: 'The ClickUp API uses OAuth2 to authenticate users.',
        codeFile: './samples/packs/apis/clickup.ts',
      },
      {
        name: 'Superhuman Docs API',
        content:
          'The Superhuman Docs API requires the user to provide an API token, passed in an Authorization header. Connectors include a specific authentication type optimized for the Superhuman Docs API.',
        codeFile: './samples/packs/authentication/superhuman_docs.ts',
      },
      {
        name: 'Copper API',
        content:
          'The Copper API requires the user to provide an API key and their email address, passed in custom HTTP headers.',
        codeFile: './samples/packs/authentication/copper.ts',
      },
      {
        name: 'Dropbox',
        content:
          'The Dropbox API uses OAuth2 to authenticate users, prompting them to approve a specific set of scopes. Additional parameters are requires on the authorization URL to ensure that offline access is granted.',
        codeFile: './samples/packs/apis/dropbox.ts',
      },
      {
        name: 'Facebook (Meta)',
        content:
          'The Facebook (Meta) APIs use OAuth2 to authenticate users, prompting them to approve a specific set of scopes.',
        codeFile: './samples/packs/apis/facebook.ts',
      },
      {
        name: 'Giphy',
        content: 'The Giphy API requires the developer to provide their API key as query parameter.',
        codeFile: './samples/packs/authentication/giphy.ts',
      },
      {
        name: 'GitHub',
        content:
          'The GitHub API uses OAuth2 to authenticate users, prompting them to approve a specific set of scopes. The authorization header uses the non-standard prefix "token" instead of the default "Bearer".',
        codeFile: './samples/packs/github/auth.ts',
      },
      {
        name: 'Google',
        content:
          "The Google APIs use OAuth2 to authenticate users, prompting them to approve a specific set of scopes. Additional parameters are requires on the authorization URL to ensure that offline access is granted. Note: It currently isn't possible to complete Google's OAuth verification process with a connector. See the [FAQ](https://docs.superhuman.com/packs/build/latest/support/faq/#google) for more information.",
        codeFile: './samples/packs/apis/google.ts',
      },
      {
        name: 'Jira',
        content:
          "The Jira API uses OAuth2 to authenticate users. After authenticating users must select which Jira instance to associate the account with, and all further API requests are sent to that instance's URL.",
        codeFile: './samples/packs/authentication/jira.ts',
      },
      {
        name: 'Microsoft',
        content:
          'The Microsoft APIs use OAuth2 to authenticate users, prompting them to approve a specific set of scopes. Additional parameters are requires on the authorization URL to ensure that offline access is granted, and PKCE is recommended.',
        codeFile: './samples/packs/apis/microsoft.ts',
      },
      {
        name: 'Okta',
        content:
          'The Okta API requires the user to provide an API key, passed as an Authorization header with a custom prefix. The user must also specify which Okta domain to connect to.',
        codeFile: './samples/packs/authentication/okta.ts',
      },
      {
        name: 'Rapid API',
        content: 'Rapid APIs require that the developer provide an API key, passed in a custom header.',
        codeFile: './samples/packs/authentication/rapidapi.ts',
      },
      {
        name: 'Salesforce',
        content:
          'The Salesforce API uses OAuth2 to authenticate users, prompting them to approve a specific set of scopes. Additional parameters are requires on the authorization URL to ensure that offline access is granted. The URL to send API requests is returned in the OAuth2 response, and passed to other formulas.',
        codeFile: './samples/packs/authentication/salesforce.ts',
      },
      {
        name: 'Slack',
        content:
          'The Slack API uses OAuth2 to authenticate users, prompting them to approve a specific set of scopes. Additional settings are required for compatibility with their non-standard implementation.',
        codeFile: './samples/packs/apis/slack.ts',
      },
      {
        name: 'Todoist',
        content:
          'The Todoist API uses OAuth2 to authenticate users, prompting them to approve a specific set of scopes.',
        codeFile: './samples/packs/todoist/auth_oauth2.ts',
      },
      {
        name: 'Typeform',
        content:
          'The Typeform API uses OAuth2 to authenticate users, prompting them to approve a specific set of scopes.',
        codeFile: './samples/packs/apis/typeform.ts',
      },
      {
        name: 'Twilio',
        content:
          'The Twilio API requires the user to provide the SID and token for their account, passed using the Web Basic scheme.',
        codeFile: './samples/packs/authentication/twilio.ts',
      },
      {
        name: 'Webflow',
        content:
          'The Typeform API uses OAuth2 to authenticate users, and requires the developer to specify the API version in a custom header.',
        codeFile: './samples/packs/apis/webflow.ts',
      },
      {
        name: 'Yahoo',
        content: 'The Yahoo APIs uses OAuth2 to authenticate users.',
        codeFile: './samples/packs/apis/yahoo.ts',
      },
    ],
  },
  {
    name: 'Cards',
    description: 'Examples that show how to create cards to preview content.',
    icon: 'material/card-text',
    category: ExampleCategory.Topic,
    component: ExampleComponent.Connector,
    triggerTokens: [],
    contentFile: './samples/packs/card/README.md',
    linkData: {
      type: UrlType.SdkReferencePath,
      url: '/connectors/features/cards',
    },
    exampleSnippets: [
      {
        name: 'Template',
        content: 'The basic structure of a card.',
        codeFile: './samples/snippets/card.ts',
      },
      {
        name: 'Basic card',
        content:
          'A formula that returns a card containing an title, subtitle, and snippet. This sample returns a card with information about a spell in the game Dungeons & Dragons.',
        codeFile: './samples/packs/dnd/card.ts',
      },
      {
        name: 'With image',
        content:
          'A formula that returns a card that includes an image. This samples returns a card with the current weather at a given location in the United States.',
        codeFile: './samples/packs/card/weather.ts',
      },
      {
        name: 'With link matching',
        content:
          'A card that can be created manually or automatically when pasting a link. This sample returns a card with the details of a task in Todoist.',
        codeFile: './samples/packs/todoist/card.ts',
      },
    ],
  },
  {
    name: 'Two-way sync',
    description: 'Examples that show how to create sync tables with editable values.',
    icon: 'material/card-text',
    category: ExampleCategory.Topic,
    component: ExampleComponent.Connector,
    triggerTokens: [],
    contentFile: './samples/packs/two-way/README.md',
    linkData: {
      type: UrlType.SdkReferencePath,
      url: '/connectors/features/sync-tables/two-way',
    },
    exampleSnippets: [
      {
        name: 'Simple two-way sync',
        content:
          "A sync table that supports user edits via two-way sync. It uses the default behavior of updating one row at a time. This sample syncs the tasks from a user's Todoist account.",
        codeFile: './samples/packs/todoist/two_way.ts',
      },
      {
        name: 'With batched updates',
        content:
          "A sync table that supports user edits via two-way sync, batch processing multiple rows at once. This sample syncs the tasks from a user's Todoist account.",
        codeFile: './samples/packs/todoist/two_way_batched.ts',
      },
      {
        name: 'Using a batch update endpoint',
        content:
          "A sync table that supports user edits via two-way sync, batch processing multiple rows at once using the API's batch update endpoint. This sample syncs the tasks from a user's Todoist account.",
        codeFile: './samples/packs/todoist/two_way_batched_endpoint.ts',
      },
      {
        name: 'With property options',
        content:
          "A sync table that supports user edits via two-way sync, with a defined set of options for certain properties. This sample syncs a user's expenses in Splitwise.",
        codeFile: './samples/packs/two-way/splitwise.ts',
      },
    ],
  },
  {
    name: 'MCP',
    description: 'Examples that show how to incorporate tools from an MCP server.',
    icon: 'material/connection',
    category: ExampleCategory.Topic,
    component: ExampleComponent.Connector,
    triggerTokens: [],
    contentFile: './samples/packs/mcp/README.md',
    linkData: {
      type: UrlType.SdkReferencePath,
      url: '/connectors/features/mcp',
    },
    exampleSnippets: [
      {
        name: 'Template',
        content: 'The basic structure of an MCP server integration.',
        codeFile: './samples/snippets/mcp/add_mcp_server.ts',
      },
      {
        name: 'No auth',
        content:
          'An MCP integration that does not require authentication. This sample connects to the Icons8 MCP server.',
        codeFile: './samples/packs/mcp/icons8.ts',
      },
      {
        name: 'Token auth',
        content:
          'An MCP integration that authenticates using a static token. This sample connects to the Ref.tools MCP server.',
        codeFile: './samples/packs/mcp/ref.tools.ts',
      },
      {
        name: 'Static OAuth client',
        content:
          'An MCP integration that authenticates using OAuth, with a static client. This sample connects to the Google Calendar MCP server.',
        codeFile: './samples/packs/mcp/google_calendar.ts',
      },
      {
        name: 'Dynamic OAuth client',
        content:
          'An MCP integration that authenticates using OAuth, with a dynamically registered client. This sample connects to the Miro MCP server.',
        codeFile: './samples/packs/mcp/miro.ts',
      },
      {
        name: 'With other building blocks',
        content:
          'A connector that uses an MCP for most tools, but includes a sync table for indexing. This sample syncs information from Todoist.',
        codeFile: './samples/packs/todoist/mcp_with_sync_table.ts',
      },
    ],
  },
  {
    name: 'Hello World',
    description: 'A simple "Hello World" connector.',
    icon: 'material/hand-wave-outline',
    category: ExampleCategory.Full,
    component: ExampleComponent.Connector,
    triggerTokens: [],
    contentFile: './samples/packs/hello_world/README.md',
    linkData: {
      type: UrlType.SamplePage,
    },
    exampleSnippets: [
      {
        name: 'Hello World',
        content: '',
        codeFile: './samples/packs/hello_world/hello_world.ts',
      },
    ],
  },
  {
    name: 'Daylight',
    description: 'A connector that fetches data about the expected hours of daylight at a location.',
    icon: 'fontawesome/regular/sun',
    category: ExampleCategory.Full,
    component: ExampleComponent.Connector,
    triggerTokens: [],
    contentFile: './samples/packs/daylight/README.md',
    linkData: {
      type: UrlType.SamplePage,
    },
    exampleSnippets: [
      {
        name: 'index.ts',
        content: '',
        codeFile: './samples/packs/daylight/daylight.ts',
      },
    ],
  },
  {
    name: 'Math',
    description: 'A connector that provides various math operations.',
    icon: 'material/calculator-variant',
    category: ExampleCategory.Full,
    component: ExampleComponent.Connector,
    triggerTokens: [],
    contentFile: './samples/packs/math/README.md',
    linkData: {
      type: UrlType.SamplePage,
    },
    exampleSnippets: [
      {
        name: 'index.ts',
        content: '',
        codeFile: './samples/packs/math/math.ts',
      },
    ],
  },
  {
    name: 'Todoist',
    description: 'A connector that integrates with the application Todoist.',
    icon: 'octicons/tasklist-16',
    category: ExampleCategory.Full,
    component: ExampleComponent.Connector,
    triggerTokens: [],
    contentFile: './samples/packs/todoist/README.md',
    linkData: {
      type: UrlType.SamplePage,
    },
    exampleSnippets: [
      {
        name: 'index.ts',
        content: '',
        codeFile: './samples/packs/todoist/full.ts',
      },
    ],
  },
  {
    name: 'Cats',
    description: 'A connector that generates images of cats.',
    icon: 'fontawesome/solid/cat',
    category: ExampleCategory.Full,
    component: ExampleComponent.Connector,
    triggerTokens: [],
    contentFile: './samples/packs/cats/README.md',
    linkData: {
      type: UrlType.SamplePage,
    },
    exampleSnippets: [
      {
        name: 'index.ts',
        content: '',
        codeFile: './samples/packs/cats/full.ts',
      },
    ],
  },
  {
    name: 'Dungeons & Dragons',
    description: 'A connector that uses an API to retrieve information about the game Dungeons & Dragons.',
    icon: 'fontawesome/solid/dragon',
    category: ExampleCategory.Full,
    component: ExampleComponent.Connector,
    triggerTokens: [],
    contentFile: './samples/packs/dnd/README.md',
    linkData: {
      type: UrlType.SamplePage,
    },
    exampleSnippets: [
      {
        name: 'index.ts',
        content: '',
        codeFile: './samples/packs/dnd/full.ts',
      },
    ],
  },
  {
    name: 'GitHub',
    description: 'A connector that integrates with GitHub.',
    icon: 'fontawesome/brands/github',
    category: ExampleCategory.Full,
    component: ExampleComponent.Connector,
    triggerTokens: [],
    contentFile: './samples/packs/github/README.md',
    linkData: {
      type: UrlType.SamplePage,
    },
    exampleSnippets: [
      {
        name: 'index.ts',
        content: '',
        codeFile: './samples/packs/github/full.ts',
      },
    ],
  },
  {
    name: 'Decision log',
    description: 'An agent that logs team decisions in a doc.',
    icon: 'material/notebook-outline',
    category: ExampleCategory.Full,
    component: ExampleComponent.Agent,
    triggerTokens: [],
    contentFile: './samples/packs/agents/decision_log/README.md',
    linkData: {
      type: UrlType.SamplePage,
    },
    exampleSnippets: [
      {
        name: 'index.ts',
        content: '',
        codeFile: './samples/packs/agents/decision_log/decision_log.ts',
      },
    ],
  },
  {
    name: 'Routines',
    description: 'Allow an agent to run automatically as the user works.',
    icon: 'material/repeat',
    category: ExampleCategory.Topic,
    component: ExampleComponent.Agent,
    triggerTokens: ['addDefaultRoutine'],
    contentFile: './samples/packs/agents/routines/README.md',
    linkData: {
      type: UrlType.SdkReferencePath,
      url: '/agents/features/triggers',
    },
    exampleSnippets: [
      {
        name: 'While writing',
        content: 'A while-writing routine that comments when a proposed date falls on a holiday.',
        codeFile: './samples/packs/agents/routines/holiday_conflicts.ts',
      },
      {
        name: 'Schedule',
        content: 'A schedule routine that summarizes the past week from GitHub and Jira.',
        codeFile: './samples/packs/agents/routines/monday_standup.ts',
      },
    ],
  },
  {
    name: 'Screen annotations',
    description: 'Underline text and add rewrite or comment cards while the user writes.',
    icon: 'material/comment-edit',
    category: ExampleCategory.Topic,
    component: ExampleComponent.Agent,
    triggerTokens: [],
    contentFile: './samples/packs/agents/screen_annotations/README.md',
    linkData: {
      type: UrlType.SdkReferencePath,
      url: '/agents/features/screen-annotations',
    },
    exampleSnippets: [
      {
        name: 'Rewrites',
        content: 'A while-writing routine that trims repeated exclamation points.',
        codeFile: './samples/packs/agents/screen_annotations/exclamation_points.ts',
      },
      {
        name: 'Comments',
        content: 'A while-writing routine that asks who owns each action item.',
        codeFile: './samples/packs/agents/screen_annotations/action_item_owners.ts',
      },
      {
        name: 'Paragraph rewrites in chat',
        content: 'A chat request that makes one paragraph of a self-review specific and confident.',
        codeFile: './samples/packs/agents/screen_annotations/self_review.ts',
      },
    ],
    exampleLinks: [
      {
        name: 'Suggestion provider',
        content: 'A sample agent that provides writing suggestions using a private connector and an external server.\n\nLimited access: This feature is only available to a limited set of partners.',
        url: 'https://github.com/superhuman/plugins-examples/blob/main/examples/date-formatter/README.md',
      },
    ],
  },
];
