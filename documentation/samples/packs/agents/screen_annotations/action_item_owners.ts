import * as sdk from "@superhuman/plugins-sdk";

export const agent = sdk.newAgent();

agent.addDefaultRoutine({
  name: "Action item owners",
  trigger: {
    kind: sdk.DefaultTriggerKind.WhileWriting,
    condition: `
      Lists an action item, task, or next step.
    `,
  },
  instructions: `
    Add a comment card to each action item with no named owner, asking who is
    taking it. Don't edit the text or guess an owner, and don't comment on the
    same item twice. Give each card a short title and a one-sentence
    explanation.
  `,
});

agent.setInstructions(`
  You help the user run tidy meetings and follow-ups. Keep replies short.
  Don't invent owners, dates, or tasks.
`);
