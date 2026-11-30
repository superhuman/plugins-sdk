import {testHelper} from './test_helper';
import {SuggestionEndpointRequestJsonSchema} from '../suggestion_schemas';
import {SuggestionEndpointResponseJsonSchema} from '../suggestion_schemas';
import * as fs from 'fs';
import {SuggestionEndpointRequestJsonSchema as generatedRequestSchema} from '../suggestions';
import {SuggestionEndpointResponseJsonSchema as generatedResponseSchema} from '../suggestions';
import {join} from 'path';
import * as vm from 'vm';
import {z} from 'zod';

describe('published suggestion SDK', () => {
  it('preserves Balanced in the browser bundle', () => {
    const module = {exports: {}};
    vm.runInNewContext(fs.readFileSync(join(__dirname, '../dist/bundle.js'), 'utf8'), {
      module,
      Buffer,
      TextEncoder,
      TextDecoder,
    });
    assert.equal((module.exports as any).ContextualTriggerAssistMode.Balanced, 'balanced');
  });

  it('preserves MCP selection and Balanced mode in consumer declarations', () => {
    const source = `import {ContextualTriggerAssistMode, newPack, SuggestionProviderType, SuggestionEndpointRequestJsonSchema, SuggestionEndpointResponseJsonSchema} from '../dist';
      import type {AgentTool, AgentConnectorMcpTool} from '../dist/types';
      const mcp: AgentConnectorMcpTool = {toolName: 'search'};
      const tools: AgentTool[] = [{type: 'Pack' as any, packId: 1, mcpTools: [mcp]}];
      const balanced = ContextualTriggerAssistMode.Balanced;
      const request: import('../dist').SuggestionRequest = {text: 'Text'};
      const contextualRequest: import('../dist').SuggestionRequest = {
        text: 'Text', dirtyRanges: [{startOffset: 0, endOffset: 0}],
        currentSuggestions: [{original: 'Text', title: 'Title', explanation: 'Why'}],
        acceptedSuggestions: [{original: 'Old', title: 'Title', explanation: 'Why', replacement: ''}],
        dismissedSuggestions: [],
      };
      const unavailable: import('../dist').SuggestionResponse = {suggestions: [], unavailable: 'Unsupported'};
      const suggestion: import('../dist').Suggestion = {startOffset: 0, endOffset: 1, original: 'X', title: 'Title', explanation: 'Why'};
      const completed: import('../dist').SuggestionResponse = {suggestions: [suggestion]};
      const nonemptyUnavailable = {suggestions: [suggestion], unavailable: 'Unsupported'};
      // @ts-expect-error An unavailable response cannot contain suggestions, including through a variable.
      const contradictory: import('../dist').SuggestionResponse = nonemptyUnavailable;
      // @ts-expect-error Summary is not part of the published response contract.
      const withSummary: import('../dist').SuggestionResponse = {suggestions: [], summary: {title: 'Clear'}};
      void completed; void contradictory; void withSummary;
      newPack().addSuggestionProvider({type: SuggestionProviderType.Endpoint, name: 'Check', endpointUrl: 'https://example.com/check'});
      void request; void contextualRequest; void unavailable; void SuggestionEndpointRequestJsonSchema; void SuggestionEndpointResponseJsonSchema;
      void tools; void balanced;`;
    testHelper.checkConsumer(source);
  });
});

describe('suggestion JSON Schemas', () => {
  const request = z.fromJSONSchema(SuggestionEndpointRequestJsonSchema as z.core.JSONSchema.JSONSchema);
  const response = z.fromJSONSchema(SuggestionEndpointResponseJsonSchema as z.core.JSONSchema.JSONSchema);

  it('publishes schemas generated from the current Zod validators', () => {
    for (const [name, generated, published] of [
      ['suggestion-request', generatedRequestSchema, SuggestionEndpointRequestJsonSchema],
      ['suggestion-response', generatedResponseSchema, SuggestionEndpointResponseJsonSchema],
    ] as const) {
      assert.deepEqual(published, generated);
      for (const directory of ['schemas', 'dist/schemas']) {
        assert.deepEqual(
          JSON.parse(fs.readFileSync(join(__dirname, '..', directory, name + '.json'), 'utf8')),
          generated,
        );
      }
    }
  });

  it('accepts exact request text and unknown request fields', () => {
    assert.deepEqual(request.parse({text: '😀 Repeated. Repeated.\n'}), {text: '😀 Repeated. Repeated.\n'});
    assert.deepEqual(request.parse({text: 'Text', protocolVersion: 1}), {text: 'Text', protocolVersion: 1});
  });

  it('accepts dirty ranges and suggestion history without requiring historical text in the snapshot', () => {
    const payload = {
      text: '😀 New draft.',
      dirtyRanges: [
        {startOffset: 3, endOffset: 6},
        {startOffset: 12, endOffset: 12},
      ],
      currentSuggestions: [{original: 'New', title: 'Clarify', explanation: 'Be precise'}],
      acceptedSuggestions: [{original: 'Old', title: 'Remove', explanation: 'Redundant', replacement: ''}],
      dismissedSuggestions: [{original: 'Earlier draft', title: 'Rewrite', explanation: 'Tone', replacement: 'Hello'}],
    };
    assert.deepEqual(request.parse(payload), payload);
    assert.deepEqual(request.parse({text: '', dirtyRanges: [], currentSuggestions: []}), {
      text: '',
      dirtyRanges: [],
      currentSuggestions: [],
    });
  });

  it('accepts empty legacy history without allowing empty fields in new suggestions', () => {
    const history = [{original: '', title: '', explanation: '', replacement: ''}];
    const payload = {
      text: 'New draft',
      currentSuggestions: history,
      acceptedSuggestions: history,
      dismissedSuggestions: history,
    };
    assert.deepEqual(request.parse(payload), payload);
    const suggestion = {startOffset: 0, endOffset: 1, original: 'X', title: 'Title', explanation: 'Why'};
    for (const field of ['original', 'title', 'explanation']) {
      assert.isFalse(response.safeParse({suggestions: [{...suggestion, [field]: ''}]}).success);
    }
  });

  it('rejects invalid dirty offsets and invalid history fields while allowing unknown fields', () => {
    for (const offset of [-1, 0.5, Number.MAX_SAFE_INTEGER + 1]) {
      for (const field of ['startOffset', 'endOffset']) {
        assert.isFalse(
          request.safeParse({text: 'Text', dirtyRanges: [{startOffset: 0, endOffset: 1, [field]: offset}]}).success,
        );
      }
    }
    assert.deepEqual(request.parse({text: 'Text', dirtyRanges: [{startOffset: 0, endOffset: 1, source: 'paste'}]}), {
      text: 'Text',
      dirtyRanges: [{startOffset: 0, endOffset: 1, source: 'paste'}],
    });
    for (const field of ['currentSuggestions', 'acceptedSuggestions', 'dismissedSuggestions']) {
      const history = {original: 'Earlier', title: 'Title', explanation: 'Why'};
      assert.isFalse(request.safeParse({text: 'Text', [field]: [{...history, replacement: null}]}).success);
      assert.isTrue(request.safeParse({text: 'Text', [field]: [{...history, startOffset: 0}]}).success);
      assert.isTrue(request.safeParse({text: 'Text', [field]: [{...history, futureField: 'v2'}]}).success);
    }
  });

  it('publishes open unavailable responses as standalone JSON', () => {
    const schema = JSON.parse(fs.readFileSync(join(__dirname, '../dist/schemas/suggestion-response.json'), 'utf8'));
    assert.deepEqual(schema, SuggestionEndpointResponseJsonSchema);
    assert.equal(schema.anyOf[1].properties.suggestions.maxItems, 0);
    assert.isUndefined(schema.anyOf[0].additionalProperties);
    assert.isUndefined(schema.anyOf[1].additionalProperties);
  });

  it('publishes the safe-integer ceiling for offsets without treating it as a text-size limit', () => {
    const schema = JSON.parse(fs.readFileSync(join(__dirname, '../dist/schemas/suggestion-response.json'), 'utf8'));
    const offsets = schema.anyOf[0].properties.suggestions.items.properties;
    // Inspect JSON directly: fromJSONSchema adds safe-integer bounds even when they are absent.
    assert.equal(offsets.startOffset.maximum, Number.MAX_SAFE_INTEGER);
    assert.equal(offsets.endOffset.maximum, Number.MAX_SAFE_INTEGER);
    const suggestion = {startOffset: 0, endOffset: 1, original: 'X', title: 'Title', explanation: 'Why'};
    for (const field of ['startOffset', 'endOffset']) {
      assert.isTrue(response.safeParse({suggestions: [{...suggestion, [field]: Number.MAX_SAFE_INTEGER}]}).success);
      assert.isFalse(
        response.safeParse({suggestions: [{...suggestion, [field]: Number.MAX_SAFE_INTEGER + 1}]}).success,
      );
      assert.isFalse(response.safeParse({suggestions: [{...suggestion, [field]: 0.5}]}).success);
    }
  });

  it('distinguishes clean checks and unavailable checks while allowing unknown fields', () => {
    assert.deepEqual(response.parse({suggestions: []}), {suggestions: []});
    assert.deepEqual(response.parse({suggestions: [], extra: true, summary: {title: 'Clear'}}), {
      suggestions: [],
      extra: true,
      summary: {title: 'Clear'},
    });
    assert.deepEqual(response.parse({suggestions: [], unavailable: 'Unsupported language'}), {
      suggestions: [],
      unavailable: 'Unsupported language',
    });
    assert.deepEqual(response.parse({suggestions: [], unavailable: 'Unsupported language', extra: true}), {
      suggestions: [],
      unavailable: 'Unsupported language',
      extra: true,
    });
  });

  for (const raw of [
    {suggestions: [], unavailable: ''},
    {suggestions: [], unavailable: '   '},
    {suggestions: [], unavailable: 'x'.repeat(201)},
    {suggestions: [], unavailable: null},
    {
      suggestions: [{startOffset: 0, endOffset: 1, original: 'X', title: 'Title', explanation: 'Why'}],
      unavailable: 'Unsupported',
    },
  ]) {
    it(`rejects contradictory or malformed responses: ${JSON.stringify(raw).slice(0, 80)}`, () => {
      assert.isFalse(response.safeParse(raw).success);
    });
  }

  it('documents and validates suggestion fields while allowing unknown fields', () => {
    const suggestion = {
      startOffset: 3,
      endOffset: 12,
      original: 'Repeated.',
      title: 'Title',
      explanation: 'Why',
      replacement: '',
    };
    assert.deepEqual(response.parse({suggestions: [suggestion]}), {suggestions: [suggestion]});
    assert.isFalse(response.safeParse({suggestions: [{...suggestion, startOffset: -1}]}).success);
    assert.deepEqual(response.parse({suggestions: [{...suggestion, importance: 'high'}]}), {
      suggestions: [{...suggestion, importance: 'high'}],
    });
  });
});
