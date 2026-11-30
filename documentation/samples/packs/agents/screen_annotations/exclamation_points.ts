import * as sdk from "@superhuman/plugins-sdk";

export const agent = sdk.newAgent();

agent.addDefaultRoutine({
  name: "Exclamation points",
  trigger: {
    kind: sdk.DefaultTriggerKind.WhileWriting,
    condition: "Uses more than one exclamation point in a row.",
  },
  instructions: `
    Add a rewrite card to each run of two or more exclamation points. Replace it
    with one mark: a period, or "!" if the sentence is clearly excited.

    Change only punctuation. Rewrites are plain text. Give each card a short
    title and a one-sentence explanation.
  `,
});

agent.setInstructions(`
  You help the user write calm, professional messages. Keep replies short.
  Don't change the user's words.
`);
