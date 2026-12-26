import { readFileSync } from 'node:fs'
import assert from 'node:assert/strict'
import test from 'node:test'
import { createHash } from 'node:crypto'

test('v159 两份逐项核查清单完整覆盖 v158 的基线文件和型号，不漏记同名套餐', () => {
  // v158 (2c7a086) 的原始缺口，按 config#id 排序后计算。保留移除项用于回查。
  for (const [file, count, digest] of [
    ['access', 74, '2974162bed413eee829bf0b1222dbfaa62b0d6cecf4777e6f2ebc12929cc773e'],
    ['specs', 30, 'efe8998025bfe3d492beb59d0047e4995beffecc0d1a4047986e5ba1596d88bb'],
  ]) {
    const url = new URL(`../docs/source-rechecks/2026-12-26/v159/${file}.md`, import.meta.url)
    const keys = readFileSync(url, 'utf8').split('\n').filter(line => line.startsWith('| [`')).map(line => {
      const [, config, model, note, remaining, evidence] = line.split('|')
      const name = text => text.match(/\[`([^`]+)`\]/)[1]
      assert.ok(note.trim())
      assert.match(remaining, /—|`[^`]+`/)
      const links = [...evidence.matchAll(/\]\(([^)]+SOURCES\.md)#([a-z0-9-]+)\)/gi)]
      assert.ok(links.length, model)
      for (const [, path, anchor] of links) {
        const source = readFileSync(new URL(path, url), 'utf8')
        assert.ok(source.includes(`### ${anchor}\n`), anchor)
      }
      return `${name(config)}#${name(model)}`
    })
    assert.equal(keys.length, count)
    assert.equal(new Set(keys).size, count)
    assert.equal(createHash('sha256').update(keys.sort().join('\n')).digest('hex'), digest)
  }
})
