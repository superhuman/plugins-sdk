---
nav: Navigation
description: Where to find the settings, panels, and tools referenced throughout this documentation, in both Superhuman Go and Docs.
---

# Navigating the products

Throughout this documentation we reference various settings screens, panels, and tools. This page explains where to find each of them in both :superhuman-go: Go and :superhuman-docs: Docs.

## :superhuman-go: Go

### Connector settings {:#connector-go}

After a connector is installed, you can access its settings by:

1. Open Superhuman Go
1. Click on **Connectors** in the side panel
1. Click the three dots next to the connector and click on the **Settings** menu item
1. Click the **Open settings** button

Alternatively, you can open the following URL in your browser:

```
https://docs.superhuman.com/go/agent/setup/{PLUGIN_ID}
```

Replace `{PLUGIN_ID}` with the ID of the plugin containing the connector.


### Agent developer settings {:#agent-go}

After an agent is installed, you can find its developer settings by opening the following URL in your browser:

```
https://docs.superhuman.com/go/agent/setup/{PLUGIN_ID}
```

Replace `{PLUGIN_ID}` with the ID of the plugin containing the agent.


### Active writing agents {:#agents-for-writing}

Move the pointer to the right edge of the page until the Superhuman Go notch appears, click **Writing suggestions**. The **Agents for writing** panel opens.


## :superhuman-docs: Docs

### Plugin list {:#pack-list}

To view the list of plugins you have created or have been shared with you:

1.  Open [Superhuman Docs](https://docs.superhuman.com/docs)
1.  Click your workspace name to open its dropdown. If you are a member of multiple workspaces, instead click the three dots next to a workspace.
1.  Click the **Packs** menu item


### Plugin invitations {:#plugin-invitations}

Plugins that have been shared with you but not yet accepted appear on the **Invitations** tab of the same page as the [plugin list](#pack-list):

1.  Open [Superhuman Docs](https://docs.superhuman.com/docs)
1.  Click your workspace name to open its dropdown. If you are a member of multiple workspaces, instead click the three dots next to a workspace.
1.  Click the **Packs** menu item
1.  Click the **Invitations** tab


### Plugin Studio {:#plugin-studio}

To open a plugin in the Plugin Studio:

1.  Open [Superhuman Docs](https://docs.superhuman.com/docs)
1.  Click your workspace name to open its dropdown. If you are a member of multiple workspaces, instead click the three dots next to a workspace.
1.  Click the **Packs** menu item
1.  Click the plugin you want to open

!!! tip "Opening a plugin directly"

    You can also open a plugin directly by visiting `https://docs.superhuman.com/p/<PLUGIN_ID>`, replacing `<PLUGIN_ID>` with your plugin's ID.


### Create a plugin {:#create-pack}

To create a new plugin:

1.  Open [Superhuman Docs](https://docs.superhuman.com/docs)
1.  Click your workspace name to open its dropdown. If you are a member of multiple workspaces, instead click the three dots next to a workspace.
1.  Click the **Packs** menu item
1.  Click the **Create Pack** button in the upper right

!!! tip "Creating a plugin directly"

    Type **[pack.new](https://pack.new)** into your browser to skip these steps and create a new plugin in your default workspace.


### Connector side panel {:#connector-panel}

After installing a connector, you can open its side panel by:

1. Click the **Insert & explore features** :material-shape-plus: button in the upper-right of the doc
1. Click on the **Packs** tab of the panel that opens
1. Under the **Installed Packs** section click on the name of the connector


### Pack maker tools {:#connector-maker-tools}

The Pack maker tools is a drawer that opens at the bottom of the doc, allowing you to view the logs and manage some advanced settings for the connector within the doc. To open the tools:

1. Click the three dots icon to the upper-right of the doc
1. Select the menu item **Pack maker tools**.

This option is only visible if you have [Developer Mode](#developer-mode) enabled on your :superhuman-docs: Docs account.


### Developer mode {:#developer-mode}

To enable developer mode:

1. Open <https://docs.superhuman.com/account#developerTools>
1. Expand **Developer tools** section
1. Toggle on **Enable developer mode** option
