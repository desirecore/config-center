import { readFileSync } from 'node:fs'
import assert from 'node:assert/strict'
import test from 'node:test'
import { createHash } from 'node:crypto'

test('v157 两份逐项核查清单完整覆盖 v156 的基线文件和型号，不漏记同名套餐', () => {
  // v156 (ab07fa4) 的原始缺口，按 config#id 排序后计算。保留移除项用于回查。
  for (const [file, count, digest] of [
    ['access', 288, 'b2a0cbb531e0098e41271d5ef4fc4c5e2c6f21f39e78225b6f9bb04dbcc4949e'],
    ['specs', 266, 'c67a50d8297fe9b01f8e4252d2cb310c9bbe6c471d3647f9621f897d8b9cd226'],
  ]) {
    const url = new URL(`../docs/source-rechecks/2026-12-26/v157/${file}.md`, import.meta.url)
    const keys = readFileSync(url, 'utf8').split('\n').filter(line => line.startsWith('| [`')).map(line => {
      const [, config, model, note, evidence] = line.split('|')
      const name = text => text.match(/\[`([^`]+)`\]/)[1]
      assert.ok(note.trim())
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
