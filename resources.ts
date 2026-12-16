/**
 * MIME types supported by formula UI resources.
 * TODO(parker): Unhide once formula UI resources are generally available.
 * @hidden
 */
export enum MimeType {
  /** A self-contained MCP application HTML document. */
  McpAppHtml = 'text/html;profile=mcp-app',
}

/**
 * Authoring definition of a UI resource passed to and returned by {@link makeResource}.
 * TODO(parker): Unhide once formula UI resources are generally available.
 * @hidden
 */
export interface ResourceDefinition {
  /** Unique resource name within the plugin. */
  readonly name: string;
  /** Supported resource MIME type. */
  readonly mimeType: MimeType;
  /** Inlined HTML content rendered by the host. */
  readonly content: string;
}

/**
 * Formula authoring UI binding attaching a {@link ResourceDefinition} to a top-level formula.
 * TODO(parker): Unhide once formula UI resources are generally available.
 * @hidden
 */
export interface FormulaUiDefinition {
  /** The UI resource displayed for this formula. */
  readonly resource: ResourceDefinition;
}

/**
 * Creates a typed UI resource definition that can be attached to a formula via `ui: {resource}`.
 * TODO(parker): Unhide once formula UI resources are generally available.
 * @hidden
 */
export function makeResource(definition: ResourceDefinition): ResourceDefinition {
  return Object.freeze({
    name: definition.name,
    mimeType: definition.mimeType,
    content: definition.content,
  });
}
