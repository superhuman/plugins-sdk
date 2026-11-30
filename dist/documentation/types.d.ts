export interface AutocompleteSnippet {
    triggerTokens: string[];
    content: string;
    codeFile: string;
}
export interface CompiledAutocompleteSnippet {
    triggerTokens: string[];
    content: string;
    code: string;
}
export interface ExampleSnippet {
    name: string;
    content: string;
    codeFile: string;
    status?: ExampleStatus;
}
/**
 * An example that lives at a URL, such as GitHub, instead of in a snippet. The docs page shows `content`
 * and a button to `url`. It is left out of examples.json, which only has code the editor can insert.
 */
export interface ExampleLink {
    name: string;
    content: string;
    url: string;
}
export interface CompiledExampleSnippet {
    name: string;
    content: string;
    code: string;
    status?: ExampleStatus;
}
export interface Example {
    name: string;
    description: string;
    icon?: string;
    category: ExampleCategory;
    component: ExampleComponent;
    triggerTokens: string[];
    linkData: LinkData;
    contentFile: string;
    exampleSnippets: ExampleSnippet[];
    exampleLinks?: ExampleLink[];
    status?: ExampleStatus;
}
export interface CompiledExample {
    name: string;
    description: string;
    icon?: string;
    category: ExampleCategory;
    component: ExampleComponent;
    triggerTokens: string[];
    exampleFooterLink: string;
    learnMoreLink?: string;
    content: string;
    exampleSnippets: CompiledExampleSnippet[];
    status?: ExampleStatus;
}
export interface LinkData {
    type: UrlType;
    url?: string;
}
export declare enum UrlType {
    SamplePage = "SamplePage",
    SdkReferencePath = "SdkReferencePath",
    Web = "Web"
}
export declare enum ExampleCategory {
    Topic = "Topic",
    Full = "Full"
}
export declare enum ExampleComponent {
    Connector = "Connector",
    Agent = "Agent"
}
export declare enum ExampleStatus {
    Beta = "Beta"
}
export interface VSCodeSnippet {
    scope: string;
    prefix: string;
    body: string;
    description: string;
}
export type VSCodeSnippets = Record<string, VSCodeSnippet>;
