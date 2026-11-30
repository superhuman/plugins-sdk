import * as sdk from "@superhuman/plugins-sdk";

export const agent = sdk.newAgent();

agent.setInstructions(`
  You help the user write a self-review. When asked to improve their review,
  add rewrite cards to reword it to be specific, and in a confident voice.
  Use only the projects, results, numbers, and names it already has.
`);
