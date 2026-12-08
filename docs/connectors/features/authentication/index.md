---
nav: Overview
description: Configure your connector to request credentials from the user and pass them along with your fetcher requests.
---

# Authenticate with other services

One of the key use cases for connectors is integrating Superhuman with other apps and services, which often involves some form of authentication. When building a connector you specify the type of authentication required by the API and the platform handles the credentials exchange, token storage, and account management.

[View example code][samples]{ .md-button }


## Authentication in use

Connectors that use system-wide authentication (all users use the developer's credentials) don't require any additional setup by the user, and can be used just like connectors without any authentication.

Connectors that support per-user authentication require some additional setup. Users must sign in to their accounts and connect them to Superhuman Docs, as well as choose which account to authenticate with when using the building blocks from that connector.


### Connect an account

Before a connector can use per-user authentication the user must sign in to connect an account.

=== ":superhuman-go: Go"

    You connect an account as part of installing the connector.

=== ":superhuman-docs: Docs"

    The first time a user adds a building block that requires authentication they will be shown a **Connect an account** button. Upon clicking it the user will be launched into the sign-in flow.

    <video style="width:auto" loop muted autoplay alt="Recording of authenticating with a connector." class="screenshot"><source src="site:images/auth_sign_in.mp4" type="video/mp4"></source></video>

    You can sign in to additional accounts from the **Settings** tab of the connector's side panel.

The sign in flow varies depending on the type of authentication used and the service being connected to. Connected accounts are shared across :superhuman-go: Go and :superhuman-docs: Docs, so an account you connect in one is available to choose in the other. You manage all of your connected accounts, including those used by Go connectors, from the [Account settings][account_settings] page of :superhuman-docs: Docs.


### Select an account

When a building block uses authentication, you choose which connected account it should use.

=== ":superhuman-go: Go"

    You select the account when you install the connector, and that single account is used for everything the connector does, both indexing and tool calls.

=== ":superhuman-docs: Docs"

    In the formula editor the account is shown as the first parameter to the formula, and in the other dialogs the account to use is displayed as a dropdown list.

    === "In the formula editor"
        {{screenshot("images/auth_formula.png", "Account selection in the formula editor")}}
    === "In the action builder"
        {{screenshot("images/auth_action.png", "Account selection in the action builder")}}
    === "In the column format settings"
        {{screenshot("images/auth_column_format.png", "Account selection in the column format settings")}}
    === "In the sync table settings"
        {{screenshot("images/auth_sync_table.png", "Account selection in the sync table settings")}}


## Add authentication to your connector

There are two supported forms of authentication: per-user and system-wide.

### Per-user authentication {: #user}

User authentication requires that users of the connector provide their own credentials. This is the most common form of authentication, as it allows the connector to access the private data of each user. To add per-user authentication use the `setUserAuthentication()` method:

```ts
connector.setUserAuthentication({
  // A variety of different authentication types are supported.
  type: sdk.AuthenticationType.HeaderBearerToken,
  // Additional settings...
});
```

The types of authentication supported, as well as the additional settings, are described in the sections below.

### System-wide authentication {: #system}

System authentication requires you to provide a single set of credentials that all users will share. This form of authentication is often used for APIs that require an API key or token, but don't provide access to private data. To add system-wide authentication use the `setSystemAuthentication()` method:

```ts
connector.setSystemAuthentication({
  // A variety of different authentication types are supported.
  type: sdk.AuthenticationType.HeaderBearerToken,
  // Additional settings...
});
```

After adding the code, build a new version of your connector and then navigate to the **Settings** tab. There you'll see an **Add system authentication** button you can use to set the credentials.

{{screenshot("images/auth_system.png", "Entering system credentials")}}

The types of authentication supported, as well as the additional settings, are described in the sections below.


## Authentication types

The platform supports a fixed set of authentication types which cover the most common patterns that APIs use. In addition you can define your own form of [custom token authentication](#custom-tokens) to support more complex scenarios. It's not possible to write completely custom authentication code however, as connectors don't have direct access to the user's credentials. If your API's authentication needs can't be met by any of these types please [contact support][support].

The sections below will cover some of the most common types of authentication, and you can see the full set in the [`AuthenticationType`][AuthenticationType] enum.


### Simple tokens

Many APIs use tokens or keys for authentication. Per-user tokens are typically generated from a settings screen within the application, while API keys are often generated when registering an app in a developer portal. How you pass these tokens varies depending on the API, and the platform provides built-in support for the most common methods:

=== "Authorization header"

    Use [`HeaderBearerToken`][HeaderBearerToken] authentication for APIs that expect the token to be passed in the `Authorization` header with the prefix `Bearer`. For example:

    ```
    GET /users/me
    Host: api.example.com
    Authorization: Bearer <token>
    ```

    Can be implemented using:

    ```ts
    connector.setUserAuthentication({
      type: sdk.AuthenticationType.HeaderBearerToken,
    });
    ```

    [View example code][sample_auth_header]{ .md-button }

=== "Custom header"

    Use [`CustomHeaderToken`][CustomHeaderToken] authentication for APIs that expect the token in a custom header, with an optional prefix. For example:

    ```
    GET /users/me
    Host: api.example.com
    X-API-Key: <token>
    ```

    Can be implemented using:

    ```ts
    connector.setUserAuthentication({
      type: sdk.AuthenticationType.CustomHeaderToken,
      headerName: "X-API-Key",
    });
    ```

    [View example code][sample_custom_header]{ .md-button }

=== "Multiple headers"

    Use [`MultiHeaderToken`][MultiHeaderToken] authentication for APIs that expect multiple tokens in HTTP headers. For example:

    ```
    GET /users/me
    Host: api.example.com
    X-API-Key: <token>
    X-API-Secret: <secret>
    ```

    Can be implemented using:

    ```ts
    connector.setUserAuthentication({
      type: sdk.AuthenticationType.MultiHeaderToken,
      headers: [
        { name: "X-API-Key", description: "The key." },
        { name: "X-API-Secret", description: "The secret." },
      ],
    });
    ```

    [View example code][sample_multiple_headers]{ .md-button }

=== "Query parameter"

    Use [`QueryParamToken`][QueryParamToken] authentication for APIs that expect the token in a URL query parameter. For example:

    ```
    GET /users/me?key=<token>
    Host: api.example.com
    ```

    Can be implemented using:

    ```ts
    connector.setUserAuthentication({
      type: sdk.AuthenticationType.QueryParamToken,
      paramName: "key",
    });
    ```

    [View example code][sample_query_param]{ .md-button }

=== "Multiple query parameters"

    Use [`MultiQueryParamToken`][MultiQueryParamToken] authentication for APIs that expect multiple tokens in URL query parameters. For example:

    ```
    GET /users/me?key=<token>&secret=<secret>
    Host: api.example.com
    ```

    Can be implemented using:

    ```ts
    connector.setUserAuthentication({
      type: sdk.AuthenticationType.MultiQueryParamToken,
      params: [
        { name: "key", description: "The key." },
        { name: "secret", description: "The secret." },
      ],
    });
    ```

    [View example code][sample_multiple_query_params]{ .md-button }

---

When using per-user authentication, the user will be prompted to enter their token when connecting their account.

{{screenshot("images/auth_token.png", "Users entering an auth token")}}

!!! tip "Set an instructions URL"
    It may not be obvious to users where they can find their API token. You can set the `instructionsUrl` field of the authentication configuration to a relevant help center article, or in some cases directly to the screen within the application that lists the API token. The platform will link to this URL in the dialog.
    ```ts
    connector.setUserAuthentication({
      type: sdk.AuthenticationType.HeaderBearerToken,
      instructionsUrl: "https://help.example.com/where-is-my-api-token",
    });
    ```


### Custom tokens {: #custom-tokens}

Some APIs require a combination of tokens to be used, or for them to be passed in the request body or URL. In these cases you can use the [`Custom`][Custom] authentication type.

!!! warning "Approval required"
    In order to use `Custom` authentication your connector must get approval. [Contact support][support_network_domain] to request approval.

Consider this example, where a key is passed in the URL and an additional token is passed in the request body:

```
POST /api/<key>/users
Host: api.example.com
Content-Type: application/json

{
  "token": "<token>",
  "name": "Art Vandelay"
}
```

This can be accomplished using a `Custom` authentication configuration like:

```ts
connector.setSystemAuthentication({
  type: sdk.AuthenticationType.Custom,
  params: [
    { name: "key", description: "The API key" },
    { name: "token", description: "The account token" },
  ],
});
```

Each token defined within the `params` array will result in an additional prompt in the authentication dialog:

{{screenshot("images/auth_custom.png", "Entering tokens for custom authentication")}}

{% raw %}
Unlike with other authentication types where the values are added to your fetch requests automatically, with `Custom` authentication you must manually add these tokens to your request. Wherever you need to inject one of these tokens enter a placeholder value instead, and before your request is sent the platform will replace it with the value of the corresponding token. The placeholder format is `{{<paramName>-<invocationToken>}}`, where `<paramName>` is the name of the token you defined and `<invocationToken>` is the unique ID generated for that execution of your connector.
{% endraw %}

{% raw %}
```ts
connector.addFormula({
  // ...
  execute: async function ([], context) {
    let invocationToken = context.invocationToken;
    let keyPlaceholder = "{{key-" + invocationToken + "}}";
    let tokenPlaceholder = "{{token-" + invocationToken + "}}";
    let url = "https://api.example.com/api/" + keyPlaceholder + "/users";
    let body = {
      token: tokenPlaceholder,
      name: "Art Vandelay",
    };
    let response = await context.fetcher.fetch({
      method: "POST",
      url: url,
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(body),
    });
    // ...
  },
});
```
{% endraw %}

[View example code][sample_custom]{ .md-button }


### Username and password

Some APIs authenticate using a username and password, or an equivalent account identifier and secret. The web has long supported this through the ["Basic" authorization scheme][wikipedia_basic_auth], where the username and password are encoded and passed in the `Authorization` header.

```
GET /users/me
Host: api.example.com
Authorization: Basic <base64 encoded username & password>
```

You can support this by using [`WebBasic`][WebBasic] authentication in your connector:

```ts
connector.setUserAuthentication({
  type: sdk.AuthenticationType.WebBasic,
});
```

{{screenshot("images/auth_basic.png", "Users entering their username and password")}}

[View example code][sample_web_basic]{ .md-button }

!!! tip "Customize the dialog"
    Sometimes Basic authentication is used for other types of identifiers and secrets, and the terms "Username" and "Password" in the dialog can be misleading. You can customize the dialog using the `uxConfig` field of the authentication configuration.
    ```ts
    connector.setUserAuthentication({
      type: sdk.AuthenticationType.WebBasic,
      uxConfig: {
        placeholderUsername: "Account ID",
        placeholderPassword: "Secret Token",
      },
    });
    ```


### Token exchange

Some APIs use short-lived tokens which must be obtained through an credential exchange or approval process. The industry-wide standard for this is OAuth 2.0, which is supported in the Plugins SDK. You can read more about it in the [OAuth guide][oauth_guide]. Other forms of token exchange are not currently supported.


### Superhuman Docs API token

Connectors that connect to the Superhuman Docs API should use [`CodaApiHeaderBearerToken`][CodaApiHeaderBearerToken] authentication, which works much like `HeaderBearerToken` but is optimized for the Superhuman Docs API. It allows the user to easily create new Superhuman Docs API tokens directly from the sign-in flow, passing them in the `Authorization` header of outgoing requests. For example:

```
GET /apis/v1/whoami
Host: docs.superhuman.com
Authorization: Bearer <token>
```

Can be implemented using:

```ts
connector.setUserAuthentication({
  type: sdk.AuthenticationType.CodaApiHeaderBearerToken,
});
```

Enabling the option `shouldAutoAuthSetup: true` further simplifies the sign-in experience, automatically creating the Superhuman Docs API token with default settings.

[View example code][sample_coda_api]{ .md-button }


### AWS Signature Version 4

Amazon Web Services (AWS) use a proprietary authentication scheme, and the platform provides built-in support for it. You can read more about it in the [AWS authentication guide][aws_guide].


## Set connection requirements

If a connector includes any form of user authentication then by default all of the building blocks within that connector are assumed to require a connected account. You can set the `connectionRequirement` property on individual formulas or sync tables to make an account optional or not used.

```ts
connector.setUserAuthentication({
  // ...
});

connector.addFormula({
  name: "NeedsAuthFormula",
  // ...
});

connector.addFormula({
  name: "NoAuthNeededFormula",
  // ...
  connectionRequirement: sdk.ConnectionRequirement.None,
});
```

Alternatively, you can set the `defaultConnectionRequirement` field of the authentication configuration to specify a different default, and then opt-in formulas or sync tables as needed.

```ts
connector.setUserAuthentication({
  // ...
  defaultConnectionRequirement: sdk.ConnectionRequirement.None,
});

connector.addFormula({
  name: "NeedsAuthFormula",
  // ...
  connectionRequirement: sdk.ConnectionRequirement.Required,
  // ...
});

connector.addFormula({
  name: "NoAuthNeededFormula",
  // ...
});
```


## Set account names {: #name}

By default the accounts that users connect to will be given the same name as their Superhuman account. While this works fine the majority of the time, if they are connecting to a team account or multiple accounts it is not very helpful. Therefore we strongly recommend that you implement a [`getConnectionName`][getConnectionName] function in your authentication configuration to set a more meaningful account name. This is typically done by making a Fetcher request to a user information endpoint in the API and then returning the name of the account.

```ts
connector.setUserAuthentication({
  // ...
  getConnectionName: async function(context) {
    let response = await context.fetcher.fetch({
      method: "GET",
      url: "https://api.example.com/users/me",
    });
    return response.body.username;
  },
});
```

This function is run after the user has entered their credentials, and the credentials are automatically applied to the Fetcher request.

[View example code][sample_connection_name]{ .md-button }

!!! tip "Use detailed account names"
    If your service allows users to [connect to multiple endpoints](#endpoints), we recommend that you include the endpoint name as well. For example, a pattern like "User Name (Endpoint Name)".


## Account-specific endpoints {: #endpoints}

Some services host a unique domain or subdomain for each account, and require that API requests be sent there. For example, a user may access the service at `vandelay.example.com` and the API requests should be sent to `vandelay.example.com/api`. This is supported in connectors using account-specific endpoints.

The endpoint URL is determined using one of the methods in the sections below. Once set it's available in your formulas and functions via `context.endpoint`.

```ts
connector.addFormula({
  // ...
  execute: async function ([], context) {
    // Retrieve the endpoint that the user set.
    let endpoint = context.endpoint;
    let url = endpoint + "/api/v1/users/me";
    // ...
  },
});
```

Alternatively you can use a relative URL, and it will have the endpoint URL automatically prepended.

```ts
connector.addFormula({
  // ...
  execute: async function ([], context) {
    // The endpoint URL will be automatically prepended.
    let url = "/api/v1/users/me";
    // ...
  },
});
```


### Manual entry

To require the user to enter the endpoint URL, set the `requiresEndpointUrl` field to `true`. If you are expecting a subdomain, for additional validation set the `endpointDomain` field to the root domain that all subdomains share.

```ts
connector.setUserAuthentication({
  // ...
  requiresEndpointUrl: true,
  endpointDomain: "example.com",
});
```

When the user connects to their account they will now also be asked to provide the endpoint URL for their account.

{{screenshot("images/auth_endpoint.png", "Setting the endpoint URL")}}

[View example code][sample_manual_endpoint]{ .md-button }

!!! warning "Not compatible with OAuth2"
    Connectors that use OAuth2 authentication don't support a manual prompt for the endpoint URL. They should instead use one of the alternate options listed below.


### Token exchange

Some APIs that use OAuth2 authentication return the endpoint URL during the token exchange, as a custom property within the JSON body:

```json
{
  "access_token": "...",
  "token_type": "bearer",
  "site_url": "https://vandelay.example.com"
}
```

You can automatically extract this value and use it as the endpoint URL by setting the `endpointKey` field of the authentication configuration.

```ts
connector.setUserAuthentication({
  type: sdk.AuthenticationType.OAuth2,
  // ...
  endpointKey: "site_url",
});
```

[View example code][sample_automatic_endpoint]{ .md-button }

### User selection {: #setendpoint}

If the service allows the same user account to access multiple endpoints, and those endpoints can be determined with an API call, then you can prompt the user to select the endpoint they wish to connect to. This is accomplished using a `postSetup` step of the type `SetEndpoint`.

```ts
connector.setUserAuthentication({
  // After approving access, the user should select which instance they want to
  // connect to.
  postSetup: [{
    type: sdk.PostSetupType.SetEndpoint,
    name: "SelectEndpoint",
    description: "Select the site to connect to:",
    // Generate the list of endpoint options.
    getOptions: async function (context) {
      // Make a request to the API to retrieve the sites they can access.
      let response = await context.fetcher.fetch({
        method: "GET",
        url: "https://api.example.com/my/sites",
      });
      let sites = response.body.sites;
      return sites.map(site => {
        return { display: site.name, value: site.url };
      });
    },
  }],
});
```

The step's `getOptions` works like [dynamic autocomplete][autocomplete_dynamic], fetching the list of available endpoints and returning a display name and value for each. Note that the returned endpoints must be an object with a `display` and `value` field. Further, the `value` must be a valid URL. After the user enters their credentials they will be prompted to select one of the endpoints in a dialog.

{{screenshot("images/auth_setendpoint.png", "Selecting from a list of endpoints")}}

[View example code][sample_selected_endpoint]{ .md-button }

!!! warning "Connection name generated twice"
    When using this feature the [`getConnectionName` function](#name) is run multiple times: once before the endpoint is selected and again after. Make sure your code works correctly in both cases. Before the endpoint is available you can return a generic name, which will get overwritten later.


### Network domains

Typically a connector can only make HTTP requests to the [network domains][network_domains] it declares. If the selected endpoint URL is outside of the connector's declared domains then requests to it will fail. The `endpointDomain` field in the authentication settings can be used to validate manually entered endpoints provided by users, helping to prevent mistakes.

There are services however where each account is associated with a distinct domain, instead of a sub-domain of a common root domain. This makes it impossible to declare them ahead of time as network domains. In these cases you can omit network domain declaration from your connector, which will allow it to make requests to the account's endpoint URL (and only that URL) regardless of domain.


[samples]: ../../../connectors/examples/feature/authentication.md
[sample_auth_header]: ../../../connectors/examples/feature/authentication.md#authorization-header
[sample_custom_header]: ../../../connectors/examples/feature/authentication.md#custom-header
[sample_query_param]: ../../../connectors/examples/feature/authentication.md#query-parameter
[sample_web_basic]: ../../../connectors/examples/feature/authentication.md#username-and-password
[sample_manual_endpoint]: ../../../connectors/examples/feature/authentication.md#manual-endpoint
[sample_automatic_endpoint]: ../../../connectors/examples/feature/authentication.md#automatic-endpoint
[sample_selected_endpoint]: ../../../connectors/examples/feature/authentication.md#user-selected-endpoint
[sample_connection_name]: ../../../connectors/examples/feature/authentication.md#oauth2
[sample_coda_api]: ../../../connectors/examples/feature/authentication.md#superhuman-docs-api-token
[sample_custom]: ../../../connectors/examples/feature/authentication.md#custom-tokens
[sample_multiple_query_params]: ../../../connectors/examples/feature/authentication.md#multiple-query-parameters
[sample_multiple_headers]: ../../../connectors/examples/feature/authentication.md#multiple-headers

[account_settings]: https://docs.superhuman.com/account
[AuthenticationType]: ../../../reference/sdk/core/enumerations/AuthenticationType.md
[support]: ../../../support/index.md
[coda_api_auth]: https://docs.superhuman.com/developers/apis/v1#section/Authentication
[HeaderBearerToken]: ../../../reference/sdk/core/enumerations/AuthenticationType.md#headerbearertoken
[CustomHeaderToken]: ../../../reference/sdk/core/enumerations/AuthenticationType.md#customheadertoken
[QueryParamToken]: ../../../reference/sdk/core/enumerations/AuthenticationType.md#queryparamtoken
[QueryParamToken]: ../../../reference/sdk/core/enumerations/AuthenticationType.md#custom
[wikipedia_basic_auth]: https://en.wikipedia.org/wiki/Basic_access_authentication
[WebBasic]: ../../../reference/sdk/core/enumerations/AuthenticationType.md#webbasic
[Custom]: ../../../reference/sdk/core/enumerations/AuthenticationType.md#custom
[getConnectionName]: ../../../reference/sdk/core/interfaces/BaseAuthentication.md#getconnectionname
[network_domains]: ../fetcher.md#network-domains
[autocomplete_dynamic]: ../../features/parameters/autocomplete.md#dynamic-options
[oauth_guide]: oauth2.md
[MultiQueryParamToken]: ../../../reference/sdk/core/enumerations/AuthenticationType.md#multiqueryparamtoken
[CodaApiHeaderBearerToken]: ../../../reference/sdk/core/enumerations/AuthenticationType.md#codaapiheaderbearertoken
[AWSAccessKey]: ../../../reference/sdk/core/enumerations/AuthenticationType.md#awsaccesskey
[support_network_domain]: ../../../support/index.md#approvals
[MultiHeaderToken]: ../../../reference/sdk/core/enumerations/AuthenticationType.md#multiheadertoken
[aws_guide]: aws.md
