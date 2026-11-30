---
nav: Overview
description: Add comments or rewrites to text while the user writes.
---

# Screen annotations

Agents can draw on-screen annotations, similar to the ones Grammarly creates. These can be a useful way for your agent to collaborate with users on their work.

Currently, screen annotation can only be added to editable text, like an email draft, document content, etc.

[View examples][examples]{ .md-button .md-button--primary }


## Underlined suggestions

Underlined suggestions are available when the agent runs from a [while-writing trigger][while_writing_trigger]. Two underline types are supported: rewrites and comments.

=== ":material-comment-edit: Rewrites"

    Rewrite cards allow the agent to suggest alternate text, similar to how Grammarly works. Clicking the card applies the replacement and removes the card.

    {{screenshot("images/agent_annotation_rewrite.png", "A rewrite annotation offering replacement text")}}

=== ":material-comment-text: Comments"

    Comment cards can be used to provide context or more nuanced recommendations.

    {{screenshot("images/agent_annotation_comment.png", "A comment annotation with a fact about a dog breed")}}

To add these annotations, simply mention them in your agent's instructions.

```{.ts hl_lines=8-11}
agent.addDefaultRoutine({
  name: "More dogs",
  trigger: {
    kind: sdk.DefaultTriggerKind.WhileWriting,
    condition: "The writing mentions a dog or a dog breed.",
  },
  instructions: `
    When the writing talks about a dog in a negative way, rewrite
    it to have a more positive spin.
    When the writing mentions a dog breed, add a comment with a
    fun fact about that breed.
  `,
});
```

!!! info "Rewrites are plain text only"

    Rewrite suggestions can only include plain text as the suggested replacement text. It's not possible to suggest alternative text that includes formatting, images, etc.


## Paragraph-level rewrites

The while-writing trigger runs without user input, but sometimes the agent needs more information before it can suggest changes.  Agents running in the chat panel can suggest rewrites, but not add comments.

Each rewrite applies to an entire paragraph and appears as a dot beside it. Hover over the dot to open the card, then review each paragraph's rewrite separately.

{{screenshot("images/agent_annotation_vbar.png", "A dot beside a paragraph, with the rewrite card open on hover")}}

```{.ts hl_lines=8-11}
agent.setInstructions(`
  When the user asks to make their writing sound like a dog, rewrite it to 
  include dog noises.
`);
```


## Titles and explanations

Screen annotations can provide context to the user through their title and/or explanation. The model fills these in as it's creating the annotation. 

=== "Underlined rewrite"

    The title is shown at the top of the card and the explanation is shown when the user hovers over the info icon.

    {{screenshot("images/agent_annotation_context_rewrite.png", "The title and explanation on a rewrite card.")}}

=== "Underlined comment"

    The title is shown at the top of the card and the explanation is shown in the body.

    {{screenshot("images/agent_annotation_context_comment.png", "The title and explanation on a rewrite card.")}}

=== "Paragraph-level rewrite"

    The explanation is shown at the top of the card (as a title).

    {{screenshot("images/agent_annotation_context_vbar.png", "The title and explanation on a rewrite card.")}}

In underlined suggestion cards, explanations can contain rich text. They accept the same set of markdown formatting as chat messages. See the [Chat guide][chat_formatting] for more information.


[while_writing_trigger]: ../triggers.md#while-writing
[chat_formatting]: ../chat.md#formatting
[examples]: ../../examples/feature/screen-annotations.md
