import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs'
import { join, resolve } from 'node:path'

const ROOT = process.cwd()
const MARKETPLACE_PATH = join(ROOT, '.sage-plugin', 'marketplace.json')
const KEBAB_RE = /^[a-z0-9][a-z0-9-]*$/

const errors = []

function fail(msg) {
  errors.push(msg)
}

function readJson(path) {
  try {
    return JSON.parse(readFileSync(path, 'utf8'))
  } catch (err) {
    fail(`Invalid JSON in ${path}: ${err instanceof Error ? err.message : String(err)}`)
    return null
  }
}

if (!existsSync(MARKETPLACE_PATH)) {
  fail(`Missing ${MARKETPLACE_PATH}`)
} else {
  const marketplace = readJson(MARKETPLACE_PATH)
  if (marketplace !== null) {
    if (typeof marketplace.name !== 'string' || !KEBAB_RE.test(marketplace.name)) {
      fail('marketplace.json: "name" must be kebab-case')
    }
    if (!marketplace.owner || typeof marketplace.owner.name !== 'string' || marketplace.owner.name.trim() === '') {
      fail('marketplace.json: "owner.name" is required')
    }
    if (!Array.isArray(marketplace.plugins)) {
      fail('marketplace.json: "plugins" must be an array')
    } else {
      const seen = new Set()
      for (const entry of marketplace.plugins) {
        if (!entry || typeof entry.name !== 'string' || !KEBAB_RE.test(entry.name)) {
          fail(`marketplace.json: plugin entry has invalid name "${String(entry?.name)}"`)
          continue
        }
        if (seen.has(entry.name)) {
          fail(`marketplace.json: duplicate plugin name "${entry.name}"`)
        }
        seen.add(entry.name)

        if (typeof entry.description !== 'string' || entry.description.trim() === '') {
          fail(`marketplace.json: "${entry.name}" is missing "description"`)
        }
        if (typeof entry.source !== 'string' || entry.source.trim() === '') {
          fail(`marketplace.json: "${entry.name}" is missing "source"`)
          continue
        }

        const pluginDir = resolve(ROOT, entry.source)
        if (!existsSync(pluginDir) || !statSync(pluginDir).isDirectory()) {
          fail(`marketplace.json: "${entry.name}" source directory does not exist: ${entry.source}`)
          continue
        }

        const manifestPath = join(pluginDir, '.sage-plugin', 'plugin.json')
        if (!existsSync(manifestPath)) {
          fail(`${entry.source}: missing .sage-plugin/plugin.json`)
        } else {
          const manifest = readJson(manifestPath)
          if (manifest !== null) {
            if (manifest.name !== entry.name) {
              fail(`${entry.source}: plugin.json name "${manifest.name}" does not match marketplace entry "${entry.name}"`)
            }
            if (typeof manifest.description !== 'string' || manifest.description.trim() === '') {
              fail(`${entry.source}: plugin.json missing "description"`)
            }
            if (typeof manifest.version !== 'string' || manifest.version.trim() === '') {
              fail(`${entry.source}: plugin.json missing "version"`)
            }
            if (!manifest.author || typeof manifest.author.name !== 'string' || manifest.author.name.trim() === '') {
              fail(`${entry.source}: plugin.json missing "author.name"`)
            }
          }
        }

        const mcpPath = join(pluginDir, '.mcp.json')
        if (existsSync(mcpPath)) {
          const mcp = readJson(mcpPath)
          if (mcp !== null && (typeof mcp !== 'object' || mcp === null || typeof mcp.mcpServers !== 'object')) {
            fail(`${entry.source}: .mcp.json must contain an "mcpServers" object`)
          }
        }

        const skillsDir = join(pluginDir, 'skills')
        if (existsSync(skillsDir)) {
          for (const skillName of readdirSync(skillsDir)) {
            const skillDir = join(skillsDir, skillName)
            if (!statSync(skillDir).isDirectory()) continue
            const skillMd = join(skillDir, 'SKILL.md')
            if (!existsSync(skillMd)) {
              fail(`${entry.source}/skills/${skillName}: missing SKILL.md`)
              continue
            }
            const content = readFileSync(skillMd, 'utf8')
            if (!content.startsWith('---\n')) {
              fail(`${entry.source}/skills/${skillName}/SKILL.md: missing YAML frontmatter`)
            }
          }
        }
      }
    }
  }
}

if (errors.length > 0) {
  console.error(`Validation failed with ${errors.length} error(s):`)
  for (const err of errors) console.error(`  - ${err}`)
  process.exit(1)
}

console.log('sage-plugins-official validation passed.')
