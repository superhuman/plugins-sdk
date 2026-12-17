---
nav: Chat
description: Shape how your agent responds in chat.
cSpell:words: strikethrough
---

# Customize the chat experience

Every agent includes chat by default, so users can open it and start a conversation. The instructions you set for an agent guide its replies.

Chat is useful for working through a task with several steps or following up on a suggestion the agent makes. The sections below cover how replies are formatted, what content can appear in chat, and suggested actions.


## Formatting

Chat replies can contain rich text, formatted as Markdown. See the table below for the formatting options supported.

<table markdown>
<thead>
<tr><th>Formatting</th><th>Syntax</th><th>Notes</th></tr>
</thead>
<tbody markdown>
<tr markdown>
<td>Bold</td>
<td markdown class="nowrap">
`**text**` or `__text__`
</td>
<td></td>
</tr>
<tr markdown>
<td>Italic</td>
<td markdown class="nowrap">
`*text*` or `_text_`
</td>
<td></td>
</tr>
<tr markdown>
<td>Bold and italic</td>
<td markdown class="nowrap">
`***text***`
</td>
<td></td>
</tr>
<tr markdown>
<td>Inline code</td>
<td markdown class="nowrap">
`` `code` ``
</td>
<td></td>
</tr>
<tr markdown>
<td>Fenced code block</td>
<td markdown class="nowrap">
````
```
const answer = 42;
```
````
</td>
<td>Put an optional language after the opening fence.</td>
</tr>
<tr markdown>
<td>Heading</td>
<td markdown class="nowrap">
`#` through `######`
</td>
<td>Levels 4–6 share the same visual size.</td>
</tr>
<tr markdown>
<td>Paragraph</td>
<td markdown class="nowrap">
Blank line between blocks
</td>
<td></td>
</tr>
<tr markdown>
<td>Blockquote</td>
<td markdown class="nowrap">
`> quoted text`
</td>
<td>Renders as regular body text.</td>
</tr>
<tr markdown>
<td>Horizontal rule</td>
<td markdown class="nowrap">
`---`, `***`, or `___` on its own line
</td>
<td></td>
</tr>
<tr markdown>
<td>Strikethrough</td>
<td markdown class="nowrap">
`~~text~~`
</td>
<td></td>
</tr>
<tr markdown>
<td>Unordered list</td>
<td markdown class="nowrap">
`- item` or `* item`
</td>
<td>Indent child items to nest them.</td>
</tr>
<tr markdown>
<td>Ordered list</td>
<td markdown class="nowrap">
`1. item`
</td>
<td>Indent child items to nest them.</td>
</tr>
<tr markdown>
<td>Task list</td>
<td markdown class="nowrap">
`- [ ] open` or `- [x] done`
</td>
<td></td>
</tr>
<tr markdown>
<td>Table</td>
<td markdown class="nowrap">
```
| A   | B   |
| --- | --- |
| 1   | 2   |
```
</td>
<td></td>
</tr>
<tr markdown>
<td>Link</td>
<td markdown class="nowrap">
`[label](https://example.com)`
</td>
<td markdown>
Only `https` URLs supported.
</td>
</tr>
<tr markdown>
<td>Autolink</td>
<td markdown class="nowrap">
`https://example.com`
</td>
<td markdown>
Only `https` URLs supported.
</td>
</tr>
<tr markdown>
<td>Image</td>
<td markdown class="nowrap">
`![alt](https://example.com/img.png)`
</td>
<td markdown>
See the [images](#images) section below for restrictions.
</td>
</tr>
</tbody>
</table>

HTML tags are not supported and appear as plain text.


## Images

For security reasons, images will only be rendered if they were returned by a connector or use data URIs (starts with the `data:` scheme). See the connector [Images guide][connector_images] for more information.

Images shown in chat are scaled and cropped to fit into a small square area. Overlay buttons are added to allow the user to quickly copy or download the image.

{{screenshot("images/agent_chat_image.png", "A generated dog photo in chat with copy and download controls")}}

Multiple images shown in a row, without any other content between them, are shown in a carousel.

{{screenshot("images/agent_chat_images.png", "Two generated dog photos in a chat carousel")}}


## Suggested actions

While a chat box allows for flexible interactions, it requires users to know what to ask and spend time typing. You can improve your agent's user experience by adding suggested actions, which appear in the chat as buttons the user can click. These can advertise the agent's most common use cases and let users kick them off quickly.

{{screenshot("images/agent_suggested_actions.png", "Suggested actions under an agent's chat box")}}

When a user clicks on an action, it sends the associated prompt to the agent, as if they typed it in the chat box. Use the `addSuggestedAction()` method to add a suggested action to your agent. You can add at most three (3) actions. 

```ts
agent.addSuggestedAction({
  name: "CreatePost",
  displayName: "Create a social post",
  prompt: "Create a social post based on my writing.",
  contextual: true,
});
```

Set `contextual: true` for an action that needs on-screen content. Contextual actions appear in context-aware surfaces like the sidebar, and are hidden when there is no page context. When absent or `false`, the action shows as a starter button whenever the agent is opened in chat.


[connector_images]: ../../connectors/features/images.md#chat
