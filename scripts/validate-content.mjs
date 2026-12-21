import { execFileSync } from 'node:child_process'
import { existsSync, readFileSync } from 'node:fs'
import { parsers } from 'prettier/plugins/babel'

function check(file, text, start = 1) {
  const prose = text
    .replace(/<!--[^]*?-->/g, (match) => match.replace(/[^\n]/g, ' '))
    .replace(/https?:\/\/\S+|`[^`\n]*`/g, '')
    .replace(/\]\([^)]+\)|\\(?:url|href|label|ref)\{[^}]*\}/g, '')
    .replace(/(?<!\S)--[a-z][\w-]*/gi, '')
  prose.split('\n').forEach((line, index) => {
    if (/[–—]|-{2,}|&(?:[nm]dash|#821[12]|#x201[34]);/i.test(line)) {
      console.error(
        `${file}:${start + index}: use natural punctuation or "to" for ranges`,
      )
      process.exitCode = 1
    }
  })
}

function visit(file, node) {
  if (!node || typeof node !== 'object') return
  if (['StringLiteral', 'JSXText', 'TemplateElement'].includes(node.type)) {
    check(
      file,
      node.type === 'TemplateElement'
        ? (node.value.cooked ?? node.value.raw)
        : node.value,
      node.loc.start.line,
    )
    return
  }
  for (const child of Object.values(node)) visit(file, child)
}

const files = execFileSync(
  'git',
  ['ls-files', '-co', '--exclude-standard', '-z'],
  { encoding: 'utf8' },
).split('\0')
for (const file of files) {
  if (!file || !existsSync(file)) continue
  if (/^(public\/assets\/licenses|node_modules|out|\.next)\//.test(file))
    continue
  if (/^app\/.*\.[jt]sx?$/.test(file)) {
    const parser = /\.tsx?$/.test(file) ? parsers['babel-ts'] : parsers.babel
    visit(file, parser.parse(readFileSync(file, 'utf8'), {}).program)
  } else if (/\.(mdx?|txt|tex|html?)$/i.test(file)) {
    const prose = readFileSync(file, 'utf8')
      .replace(/^(\x60{3,}|~{3,}).*?^\1\s*$/gms, (m) =>
        m.replace(/[^\n]/g, ' '),
      )
      .replace(/^[ \t]*(?:-{3,}|\|[ |:-]+\|)[ \t]*$/gm, '')
    check(file, prose)
  }
}
if (!process.exitCode) console.log('Writing checks passed.')
