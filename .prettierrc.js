module.exports = {
  trailingComma: 'all',
  printWidth: 120,
  singleQuote: true,
  bracketSpacing: false,
  arrowParens: 'avoid',
  overrides: [
    // The monorepo release import accepts only JSON.stringify(value, null, 2) output for the plugin manifest.
    {files: '.agents/plugin.json', options: {parser: 'json-stringify'}},
    // Match the four-space JSON that Pipenv writes.
    {files: 'Pipfile.lock', options: {parser: 'json-stringify', tabWidth: 4}},
    // Match the schema generator's JSON.stringify output.
    {
      files: ['schemas/suggestion-request.json', 'schemas/suggestion-response.json'],
      options: {parser: 'json-stringify', tabWidth: 2},
    },
    // Keep this Jinja template hand-formatted. The HTML parser can rewrite Jinja strings.
    {files: 'documentation/theme/main.html', options: {requirePragma: true}},
    // Sample snippets are linted with double quotes, spaces inside braces, and an 80-column limit.
    {files: 'documentation/samples/**/*.ts', options: {singleQuote: false, bracketSpacing: true, printWidth: 80}},
    // The sync-table tutorial shows these snippets in a narrow column. The sample linter caps them at 54.
    {
      files: [
        'documentation/samples/packs/tutorials/sync-table/build2.ts',
        'documentation/samples/packs/tutorials/sync-table/build3.ts',
      ],
      options: {singleQuote: false, bracketSpacing: true, printWidth: 54},
    },
  ],
};
