---
nav: Superhuman Store
description: Publish your plugin to the Superhuman Store.
---

# Publish to the Superhuman Store

This guide covers how to create a publishing account, configure your listing, and submit your plugin for verification in the [Superhuman Store][store].


## Prerequisites

Before you publish to the Superhuman Store, make sure you have:

- Uploaded your plugin to Superhuman.
- Created a [release][versions] of your plugin.


## Create your publishing account {: #publishing-account }

Create a shared, branded Superhuman account to use as the publisher for your plugin. If you're publishing multiple plugins, you should reuse the same publishing account for all of them.

<section class="tutorial-row" markdown>
<div markdown>

Open [id.superhuman.com/signup][signup] and enter an email address associated with a team mailbox, such as `integrations@example.com`.

Then enter a password of your choosing and a name that matches your company name, such as `Example AI`.

Click **Continue with email** and complete the signup flow by entering the verification code sent to that email address.

</div>
<div markdown>

{{screenshot("images/publishing_signup.png", "The Superhuman sign-up form, with a team email address and Example AI as the full name.")}}

</div>
</section>

<section class="tutorial-row" markdown>
<div markdown>

Finally, visit [docs.superhuman.com/account][account], click the pencil icon next to the profile photo, and upload your company's icon.

</div>
<div markdown>

{{screenshot("images/publishing_account_icon.png", "The Account settings page, where you upload your company's icon.", shadow=False)}}

</div>
</section>


## Share your plugin with the publishing account

To list your plugin under your publishing account, you must first share your plugin with it. This lets you select it in the **Makers** field of your listing.

<section class="tutorial-row" markdown>
<div markdown>

1.  Open your plugin in the [Plugin Studio][navigation_plugin_studio]{ data-preview }.
2.  Click the **Share** button in the upper right, and add the publishing account's email address with **Pack admin** access.

</div>
<div markdown>

{{screenshot("images/publishing_share_dialog.png", "The Share dialog, with the publishing account's email address added as a Pack admin.")}}

</div>
</section>

The publishing account must accept the share. Sign in as the publishing account, then click the link in the notification email or navigate to your [list of plugin invitations][navigation_plugin_invitations]{ data-preview }.

All of the remaining steps in this guide can be completed from your own developer account.


## Create your listing

The content shown in the Superhuman Store comes from the listing information associated with your plugin.

{{screenshot("images/publishing_store_listing.png", "An example listing as it appears in the Superhuman Store.")}}

<section class="tutorial-row" markdown>
<div markdown>

You set listing information in the [Plugin Studio][navigation_plugin_studio]{ data-preview } across two tabs:

- **Listing** - Core details, plus additional information only relevant to publishing in the legacy [Coda Gallery][coda_gallery] (connectors in Docs only).
- **Go listing** - Additional details for plugins, plus overrides for the Superhuman Store.

</div>
<div markdown>

{{screenshot("images/publishing_pack_studio_tabs.png", "The Listing and Go listing tabs in the Plugin Studio sidebar.", shadow=False)}}

</div>
</section>

All of the fields in the tables below are required. Any fields not listed are optional and can be skipped.


### Listing tab

| Field | Details | Guidelines |
| --- | --- | --- |
| **Name** | Max 30 characters | Use the product name for a connector, or the use case, persona, or "Assistant" for an agent. See the [naming](#naming) section below for best practices.<br>Avoid titles already in the [Superhuman Store][store], "Grammarly", "Superhuman", or "agent", and trademarked names you don't own or have permission to use. |
| **Tagline** | Max 140 characters | State the outcome in one sentence: the product and capability for a connector, or the workflow and result for an agent. See the [tagline](#taglines) section below for best practices.<br>Avoid marketing claims and slogans unrelated to what it does. |
| **Icon** | 200 x 200 px, PNG or JPG | Use an icon that is unique and visually represents your brand, product, or functionality.<br>Avoid logos or brand assets from Grammarly or Superhuman, and another company's logo without permission. |
| **Pack entrypoints** | Which Superhuman products it surfaces in | Select **Go** only.<br>Don't include **Docs** unless you are publishing a connector and you've tested it in Superhuman Docs and confirmed it works. |
| **Makers** | The Superhuman account displayed as the author | Select your [publishing account](#publishing-account).<br>Avoid personal accounts. |
| **Support email** | Email address | Use an email address on your organization's primary business domain (for example, `support@example.com`).<br>Avoid personal email addresses from public email providers (`@gmail.com`, etc.). |
| **Terms of Service** | Link | Link to your own Terms of Service for this plugin.<br>Avoid placeholder or broken links, and links to unrelated sites. |
| **Privacy policy** | Link | Link to a published privacy policy that covers how your plugin handles user data. A minimal policy is acceptable.<br>Avoid placeholder or broken links, and links to unrelated sites. |

### Go listing tab

| Field | Details | Guidelines |
| --- | --- | --- |
| **Go tagline** | Max 140 characters | State the outcome in one sentence: the product and capability for a connector, or the workflow and result for an agent. See the [tagline](#taglines) section below for best practices.<br>Avoid marketing claims and slogans unrelated to what it does. |
| **Go description** | Recommended: 30–80 words; supports Markdown links (`[article](link)`) | Explain what it does, how it works, and an example of the result. See the [description](#descriptions) section below for best practices.<br>Avoid exaggerated claims, keyword stuffing, and trademarks you don't have permission to use. |
| **Go image** | Recommended: 1200 x 1200 px (displayed at various sizes); max 75 MB; PNG, JPG, or GIF | Show the plugin in action, such as the workflow or a realistic result. See the [image](#images) section below for best practices.<br>Avoid other companies' logos, stock images, and screenshots that show user data. |
| **Does this pack collect personal information from users?** | Yes / No | Select **Yes** if your plugin collects personal information from users, then complete the additional questions that appear. |


## Submit for verification

You must submit your plugin for verification before it can be published. Verification runs baseline checks for legitimacy, completeness, functionality, and trustworthiness.

Plugins that pass verification can be published in the Superhuman Store. If you don't intend to publish your plugin, you don't need to verify it.

<section class="tutorial-row" markdown>
<div markdown>

To submit for verification:

1. Open your plugin in the [Plugin Studio][navigation_plugin_studio]{ data-preview }.
2. Click the **Share** button in the upper right.
3. Click the **Publish for Go** tab.
4. Click **Submit for verification**.

</div>
<div markdown>

{{screenshot("images/publishing_submit_verification.png", "The Publish for Go tab in the Share dialog, with the Submit for verification button.")}}

</div>
</section>

??? warning "Troubleshooting: Sharing and publishing disabled"
    You may see the error *"Sharing and publishing are disabled by your organization."* To fix this, have a Superhuman organization admin visit the [Go settings panel][go_settings] and enable **Share and publish agents and connectors**.

    {{screenshot("images/publishing_sharing_disabled.png", "The Share and publish agents and connectors setting in the Go settings panel.", shadow=False)}}


## Verification process

Reviewing your plugin can take up to 3 business days, and you'll receive an email notification when it's complete. Once verified, your plugin goes live in the Superhuman Store automatically, with no extra publishing step.

If verification is rejected, you'll receive a message listing the reasons. After you address the concerns, you can apply for verification again.


## After verification

Changes to your verified plugin trigger a re-review to ensure continued adherence to trust, abuse prevention, and publishing policies:

- **New release** - Changes to your plugin's code.
- **Listing update** - Changes to your listing page, such as the title, tagline, description, or image.

Re-review can take up to 3 business days. During this time, users continue to see the previously verified version of your plugin, including its code and listing information.

!!! info "Continued compliance"

    Verified plugins must continuously meet all verification requirements. Superhuman may remove verification with 30 days' notice for any reason, or if you breach these requirements or the [Developer Terms][developer_terms] and don't fix the issue after notice.

    Superhuman may also immediately suspend your verification or Developer Platform access if required by law or if it believes your plugin could create legal or business risk or harm its products, services, reputation, or users. These requirements may change over time, and unless otherwise stated, plugins may be required to be re-verified every 12 months.


## Unpublish your plugin

To take your plugin down from the Store, open the **Share** dialog in the [Plugin Studio][navigation_plugin_studio]{ data-preview }, select the **Publish for Go** tab, and click **Unpublish**. It can take a few minutes for the change to appear in the Superhuman Store.


## Listing best practices

### Name {: #naming }

A clear name tells users what your plugin does before they open it.

- **Agents** - Name your agent for what it does and who it serves. Use the first guideline below that applies:
    1. **Clear use case** - Put the use case in the name, such as "Example Sprint Check."
    2. **Specific personas** - Put the persona in the name, such as "Example for Designers" or "Example for Managers."
    3. **Broad use cases across many personas** - Use the assistant pattern, such as "Example Assistant."
- **Connectors** - Use the name of the product or brand you connect to, such as "Example."

Names are limited to 30 characters and must be unique in the Store. See the **Name** row in the [Listing tab](#listing-tab) table above for full requirements.


### Tagline {: #taglines }

Describe the primary user outcome in one concise sentence.

- **Agent** - State the workflow it completes and the result users receive.
- **Connector** - Name the connected product or service and the main capability it brings to Superhuman.

Avoid misleading or unverifiable marketing claims (for example, "Best X agent") and irrelevant slogans or promotional content unrelated to the plugin's function.


### Description {: #descriptions }

Explain what the plugin does, how it works, and why it is useful.

- **Agent** - Describe the workflow it completes, the context it uses, and the result it produces.
- **Connector** - Describe what it connects, the data or actions it supports, and an example workflow.

Avoid describing an agent like a generic integration or describing a connector as if it independently completes an end-to-end workflow. Also avoid misleading promises or exaggerated claims, irrelevant content, promotional spam, keyword stuffing, and trademarked names or brand references without permission.


### Image {: #images }

Upload a high-quality hero image that helps users understand the plugin before reading the full description. Your image may be displayed at various sizes, so we recommend a 1200 x 1200 pixel image (PNG, JPG, or GIF, up to 75 MB).

- **Agent** - Show a realistic example or mockup of the agent in action, including the workflow, interaction, or output it produces.
- **Connector** - Show the connected products, the integration workflow, or a representative example of the data or actions available.

Don't use another company's logo, brand assets, or UI without permission. Also avoid stock images that don't represent your plugin, blurry, misleading, or manipulated screenshots, and sensitive personal or user data in the screenshot.


### Search and discoverability

When users search for plugins in the Store, matching draws from your **Go listing** fields (**Go tagline** and **Go description**) as well as your core **Listing** metadata (such as **Name** and your plugin's metadata).

As a best practice, include the core terms users would actually search for, such as role, workflow, or use case language, in your **Go tagline** and **Go description** while keeping copy accurate and readable.


[navigation_plugin_studio]: ../../support/navigation.md#plugin-studio
[navigation_plugin_invitations]: ../../support/navigation.md#plugin-invitations
[versions]: ../versions.md
[store]: https://superhuman.com/store
[signup]: https://id.superhuman.com/signup
[account]: https://docs.superhuman.com/account
[coda_gallery]: https://coda.io/gallery
[go_settings]: https://settings.superhuman.com/go-settings
[developer_terms]: https://superhuman.com/legal/terms/developer
