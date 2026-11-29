import { readdir, readFile } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { dirname, join, resolve, sep } from 'node:path';
import ts from 'typescript';
import { fileURLToPath } from 'node:url';
import { verifyReleaseManifest } from './frontend-release.mjs';

const arguments_ = process.argv.slice(2);
const dist = resolve(arguments_.find((value) => !value.startsWith('--')) || fileURLToPath(new URL('../dist/', import.meta.url)));
const webRoot = fileURLToPath(new URL('../', import.meta.url));
const oldChunks = [
  'gamota.svelte--AX2EDOc.js', 'loginCast-BXHw200p.js',
  'screenArt-Ctl40p94.js', 'screenView-81oQ8qPM.js', 'warmArt-B1qN4udt.js',
];
const files = [];
async function walk(directory) {
  for (const item of await readdir(directory, { withFileTypes: true })) {
    const path = join(directory, item.name);
    if (item.isDirectory()) await walk(path);
    else files.push(path);
  }
}
await walk(dist);
const failures = [];
try { verifyReleaseManifest(dist, { required: arguments_.includes('--require-release-manifest') }); }
catch (error) { failures.push(error.message); }
const inside = (path) => path === dist || path.startsWith(dist + sep);
function checkReference(from, specifier, urlConstructor = false) {
  if (/^(?:[a-z]+:|\/\/|#|data:)/i.test(specifier)) return;
  const local = specifier.split(/[?#]/, 1)[0];
  if (urlConstructor && /^\/(?:api\/|readyz$|ws(?:\/|$))/.test(local)) return;
  if (local.startsWith('/assets/')) {
    if (!existsSync(resolve(webRoot, `.${local}`))) failures.push(`${from.slice(dist.length + 1)} -> ${specifier}`);
    return;
  }
  let target = local.startsWith('/') ? resolve(dist, `.${local}`) : resolve(dirname(from), local);
  if (!inside(target)) return;
  if (!files.includes(target)) failures.push(`${from.slice(dist.length + 1)} -> ${specifier}`);
}

for (const path of files) {
  if (/\.map$/i.test(path)) {
    failures.push(`${path.slice(dist.length + 1)} exposes a production source map`);
  }
  if (!/\.(?:html|js|mjs|css)$/.test(path)) continue;
  const source = await readFile(path, 'utf8');
  const relative = path.slice(dist.length + 1);
  for (const name of oldChunks) {
    if (source.includes(name)) failures.push(`${relative} still mentions obsolete ${name}`);
  }
  if (/\.(?:html)$/.test(path)) {
    for (const match of source.matchAll(/(?:src|href)=["']([^"']+)["']/g)) checkReference(path, match[1]);
  } else if (/\.css$/.test(path)) {
    for (const match of source.matchAll(/url\(\s*["']?([^"')]+)["']?\s*\)/g)) checkReference(path, match[1]);
    for (const match of source.matchAll(/@import\s+["']([^"']+)["']/g)) checkReference(path, match[1]);
  } else {
    const ast = ts.createSourceFile(path, source, ts.ScriptTarget.Latest, true, ts.ScriptKind.JS);
    const visit = (node) => {
      if (ts.isImportDeclaration(node) || ts.isExportDeclaration(node)) {
        if (node.moduleSpecifier && ts.isStringLiteral(node.moduleSpecifier)) checkReference(path, node.moduleSpecifier.text);
      } else if (ts.isCallExpression(node) && node.expression.kind === ts.SyntaxKind.ImportKeyword
        && node.arguments[0] && ts.isStringLiteral(node.arguments[0])) {
        checkReference(path, node.arguments[0].text);
      } else if (ts.isNewExpression(node) && node.expression.getText(ast) === 'URL'
        && node.arguments?.[0] && ts.isStringLiteral(node.arguments[0])) {
        checkReference(path, node.arguments[0].text, true);
      } else if ((ts.isStringLiteral(node) || ts.isNoSubstitutionTemplateLiteral(node))
        && /^\/assets\/.*\.(?:webp|mp3|json|woff2?|png|svg)(?:[?#]|$)/.test(node.text)) {
        checkReference(path, node.text);
      }
      ts.forEachChild(node, visit);
    };
    visit(ast);
  }
}

if (failures.length) {
  console.error(`Production closure: ${files.length} files, ${failures.length} broken references.`);
  for (const failure of failures) console.error(`  ${failure}`);
  process.exitCode = 1;
} else {
  console.log(`Production closure: ${files.length} files; all local imports, HTML/CSS references resolve; old public chunks absent.`);
}
