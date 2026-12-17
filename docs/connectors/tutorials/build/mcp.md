---
nav: MCP connector
description: Learn how to list an MCP server as a connector for Superhuman Go.
icon: material/connection
hide:
- toc
cSpell:words: Streamable
---

# Learn to connect an MCP server to Superhuman Go

If an app already hosts an MCP server, you can easily create a connector for it in :superhuman-go: Go. The connector describes where the server is located and how to connect to it, requiring only a few lines of code.

!!! abstract "Goal"
    Package the Todoist MCP server as a connector, and use its tools in :superhuman-go: Go.

No previous tutorial is required.

{% with kind="connector" %}
{% include ".snippets/tutorial-intro.md" %}
{% endwith %}

!!! tip "Generate the connector"
    This tutorial walks through writing the connector code manually. However, you can save time by generating the code automatically using a button in the UI. See [Generate a connector][mcp_generate] in the MCP guide for more information.


## :material-magnify: Gather information about the MCP server

A connector is a thin wrapper around the MCP server, so start by pinning down what the server offers and what it requires. Before writing any code, gather three things:

- **Endpoint URL** - The URL of the server's [Streamable HTTP][mcp_transport] endpoint. Todoist publishes theirs [in their developer docs][todoist_mcp] as `https://ai.todoist.net/mcp`.
- **Authentication** - How the server identifies the user. Todoist uses OAuth2 with [dynamic client registration (DCR)][oauth2_dcr], which is common for MCP servers and means you don't have to register an application or manage client credentials yourself.
- **Tools** - The tools the server exposes. The connector passes them through as-is, so this list is effectively the feature set of your connector.

!!! tip "Manually testing a server"

    Before writing your connector code, it can be useful to manually connect to the MCP server to better understand the requirements above. The open source [MCP Inspector][mcp_inspector] is a useful tool for this.

    ```sh
    npx @modelcontextprotocol/inspector
    ```

    Enter the MCP server's information and ensure you can successfully connect. See the [compatibility section][mcp_compatibility] of the MCP guide for the full list of what is supported on this platform.


## :material-crane: Set up the project

{% with directory="todoist-connector", pack_name="Todoist Tutorial", kind="connector" %}
{% include ".snippets/setup.md" %}
{% endwith %}


## :fontawesome-solid-laptop-code: Write the code

The code is the same either way. In the CLI replace the contents of `index.ts`, and in the Plugin Studio replace the contents of the editor. Build it up one step at a time.

=== ":material-numeric-1-circle: Add the boilerplate"

    <section class="tutorial-row" markdown>
    <div markdown>

    Start with the import of the SDK and the connector definition that everything else attaches to.

    </div>
    <div markdown>

    ```ts
    import * as sdk from "@superhuman/plugins-sdk";
    export const connector = sdk.newConnector();
    ```

    </div>
    </section>


=== ":material-numeric-2-circle: Add the MCP server"

    <section class="tutorial-row" markdown>
    <div markdown>

    Register the server with `addMCPServer()`, passing the endpoint URL you found earlier.

    The `name` is an internal identifier used to namespace the server's tools. It isn't shown to users, and must contain only letters, numbers, and underscores.

    A connector can only connect to a single MCP server. Users who need to work across multiple apps install multiple connectors.

    </div>
    <div markdown>

    ```{.ts hl_lines="4-7"}
    import * as sdk from "@superhuman/plugins-sdk";
    export const connector = sdk.newConnector();

    connector.addMCPServer({
      name: "Todoist",
      endpointUrl: "https://ai.todoist.net/mcp",
    });
    ```

    </div>
    </section>


=== ":material-numeric-3-circle: Add the authentication"

    <section class="tutorial-row" markdown>
    <div markdown>

    Declare that the server uses OAuth2 with DCR. Because the platform registers the client and discovers the authorization and token endpoints on its own, there's nothing else to configure: no client ID, no secret, and no URLs.

    `useProofKeyForCodeExchange` enables [PKCE][oauth2_pkce], which modern OAuth2 providers generally require.

    Servers that don't support DCR need their OAuth URLs spelled out in code, and client credentials uploaded manually. See the [MCP guide][mcp_auth] for how to handle that case.

    </div>
    <div markdown>

    ```{.ts hl_lines="9-13"}
    import * as sdk from "@superhuman/plugins-sdk";
    export const connector = sdk.newConnector();

    connector.addMCPServer({
      name: "Todoist",
      endpointUrl: "https://ai.todoist.net/mcp",
    });

    connector.setUserAuthentication({
      type: sdk.AuthenticationType.OAuth2,
      useDynamicClientRegistration: true,
      useProofKeyForCodeExchange: true,
    });
    ```

    </div>
    </section>


=== ":material-numeric-4-circle: Declare the network domain"

    <section class="tutorial-row" markdown>
    <div markdown>

    MCP requests go through the [fetcher][fetcher], so the domain has to be declared in advance like any other outbound traffic.

    The server lives on the subdomain `ai.todoist.net`, but declare the root domain `todoist.net` to leave room for calling other endpoints later.

    </div>
    <div markdown>

    ```{.ts hl_lines="15"}
    import * as sdk from "@superhuman/plugins-sdk";
    export const connector = sdk.newConnector();

    connector.addMCPServer({
      name: "Todoist",
      endpointUrl: "https://ai.todoist.net/mcp",
    });

    connector.setUserAuthentication({
      type: sdk.AuthenticationType.OAuth2,
      useDynamicClientRegistration: true,
      useProofKeyForCodeExchange: true,
    });

    connector.addNetworkDomain("todoist.net");
    ```

    </div>
    </section>

---

!!! warning "MCP can't be tested locally"

    The CLI's `shp execute` command can be used to run a connector locally, but it currently doesn't support MCP servers or DCR. Currently the only way to test the code is to upload it and run it in :superhuman-go: Go.


## :material-cloud-upload: Upload

The code needs to be uploaded to Superhuman's servers before the connector can be installed.

{% with kind="connector" %}
{% include ".snippets/upload-install.md" %}
{% endwith %}


## :superhuman-go: Try it in Go

The connector now exists on the platform, so it's time to install it and see what the tools actually do.

=== ":material-numeric-1-circle: Find the connector"

    <section class="tutorial-row" markdown>
    <div markdown>

    Open [Superhuman Go][go_home] and click **Connectors** in the side panel.

    Find **Todoist Tutorial** in the list of connectors available to you and click on it.

    </div>
    <div markdown>

    {{screenshot("images/tutorial_mcp_search.png", "Searching for the connector in Go")}}

    </div>
    </section>


=== ":material-numeric-2-circle: Install the connector"

    <section class="tutorial-row" markdown>
    <div markdown>

    Click the **Sign in** button to begin the installation process.

    </div>
    <div markdown>

    {{screenshot("images/tutorial_mcp_signin.png", "Begin the signin process.")}}

    </div>
    </section>


=== ":material-numeric-3-circle: Connect your account"

    <section class="tutorial-row" markdown>
    <div markdown>

    Sign in to your Todoist account and approve the connector to access your data.

    </div>
    <div markdown>

    {{screenshot("images/tutorial_mcp_authorize.png", "Authorizing access to your Todoist account")}}

    </div>
    </section>


=== ":material-numeric-4-circle: Ask Go to use a tool"

    <section class="tutorial-row" markdown>
    <div markdown>

    Start a new chat and ask for something that only Todoist can answer, such as:

    ```
    List my Todoist tasks.
    ```

    It should call the appropriate tool in the MCP server and respond back with information from your account.

    </div>
    <div markdown>

    {{screenshot("images/tutorial_mcp_tasks.png", "Go listing your tasks in Todoist.")}}

    </div>
    </section>


=== ":material-numeric-5-circle: Try an action"

    <section class="tutorial-row" markdown>
    <div markdown>

    Now ask for something that changes data:

    ```
    Add a task to pick up the laundry tomorrow.
    ```

    Go should ask for you to confirm the action before running it.

    A tool is treated as an action unless the server marks it with the `readOnlyHint` annotation, so most write tools get a confirmation prompt automatically. If read-only tools are also prompting for confirmation, that annotation is missing on the server.

    </div>
    <div markdown>

    {{screenshot("images/tutorial_mcp_create_task.png", "Confirming an action before it runs")}}

    </div>
    </section>


!!! info "Troubleshooting with logs"

    If the connector couldn't reach the MCP server, or Go had trouble calling a tool, the [connector logs][logging_connector] have the details. They show each tool call with its arguments, the response that came back, and any errors along the way.

    To view them, open the [connector's settings screen][navigation_connector_go]{ data-preview } and click **Session logs**.


## :material-fast-forward: Next steps

Now that you have an MCP server running as a connector, here are some more resources you can explore:

- [MCP guide][mcp_guide] - The supported transports, features, and authentication options in more detail.
- [Example code][samples_mcp] - See more examples of working MCP connectors.
- [Publishing guide][publishing] - How to list your connector in the Superhuman Store so others can install it.


[mcp_transport]: https://modelcontextprotocol.io/specification/2025-11-25/basic/transports#streamable-http
[todoist_mcp]: https://developer.todoist.com/mcp
[oauth2_dcr]: ../../features/authentication/oauth2.md#dcr
[oauth2_pkce]: ../../features/authentication/oauth2.md#proof-key-for-code-exchange-pkce
[mcp_inspector]: https://github.com/modelcontextprotocol/inspector
[mcp_generate]: ../../features/mcp.md#generate
[mcp_compatibility]: ../../features/mcp.md#compatibility
[mcp_auth]: ../../features/mcp.md#authentication
[fetcher]: ../../features/fetcher.md
[go_home]: https://go.superhuman.com
[navigation_connector_go]: ../../../support/navigation.md#connector-go
[versions_in_use]: ../../../development/versions.md#which-version-is-in-use
[logging_connector]: ../../../development/logging.md#connector-logs
[mcp_guide]: ../../features/mcp.md
[samples_mcp]: ../../../connectors/examples/feature/mcp.md
[publishing]: ../../../development/publishing/index.md
