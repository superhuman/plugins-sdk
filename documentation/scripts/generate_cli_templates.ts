import * as fs from 'fs';
import {globSync} from 'glob';
import * as path from 'path';

// The starter files that `packs init` writes are real, type-checked samples. This copies the source of the files in
// the templates directory into a JSON file that the CLI imports, so `init` doesn't depend on the samples directory at
// runtime. Each key is the full file name, such as `agent.ts`, so adding a matching file there adds it to the JSON
// automatically.
const root = path.resolve(__dirname, '..', '..');
const templatesDir = path.join(root, 'documentation', 'samples', 'packs', 'templates');
const outputFile = path.join(root, 'documentation', 'generated', 'templates.json');

// The only files in the templates directory that are templates.
const IncludedFilePatterns = ['*.ts'];

export function readTemplates(directory: string = templatesDir): Record<string, string> {
  const files = globSync(IncludedFilePatterns, {cwd: directory, dot: true, nodir: true}).sort();
  return Object.fromEntries(files.map(file => [file, fs.readFileSync(path.join(directory, file), 'utf-8')]));
}

if (require.main === module) {
  fs.writeFileSync(outputFile, JSON.stringify(readTemplates(), null, 2) + '\n');
}
