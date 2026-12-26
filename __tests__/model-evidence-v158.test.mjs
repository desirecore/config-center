import { readFileSync } from 'node:fs'
import assert from 'node:assert/strict'
import test from 'node:test'
import { createHash } from 'node:crypto'

test('v158 两份逐项核查清单完整覆盖 v157 的基线文件和型号，不漏记同名套餐', () => {
  // v157 (3d46622) 的原始缺口，按 config#id 排序后计算。保留移除项用于回查。
  for (const [file, count, digest] of [
    ['access', 124, '1a1a5651654d61569d51f8fe580a3187c6f72c4a88868a23d3e125bea6788a22'],
    ['specs', 103, '2f2672ac72b7738d23a45fe1bb1906c52c445caa53f2905fcc18866ed56fd89f'],
  ]) {
    const url = new URL(`../docs/source-rechecks/2026-12-26/v158/${file}.md`, import.meta.url)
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
