import * as sdk from "@superhuman/plugins-sdk";

const agent = sdk.newAgent();

// BEGIN

// Add at most three suggested actions.
agent.addSuggestedAction({
  name: "${1:MyAction}",
  displayName: "${2:My display name}",
  prompt: "${3:The prompt text.}",
});
