import { readFileSync } from 'node:fs'
import assert from 'node:assert/strict'
import test from 'node:test'

test('v154 两份逐项核查清单完整覆盖 v153 的基线文件和型号，不漏记同名套餐', async () => {
  const { createHash } = await import('node:crypto')
  // v153 (e35214b) 的原始缺口，按 config#id 排序后计算。保留移除项用于回查。
  for (const [file, count, digest] of [
    ['access', 30, '4fd9bc52e37c84664895aab3181c6c24aff1ce0920d701d0caf819c9defdf74f'],
    ['specs', 34, 'b89bbfda0a58b4c588a0231c03884e85d4c54cec8af0e45558e9bb07ceb1a411'],
  ]) {
    const url = new URL(`../docs/source-rechecks/2026-12-26/v154/${file}.md`, import.meta.url)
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

test('云端短名和桌面邀测名的预算不通过家族前缀继承', () => {
  for (const [file, ids] of [
    ['desirecore', ['desirecore-flash']],
    ['xiaomi', ['mimo-x-pro-preview', 'mimo-x-flash-preview']],
  ]) {
    const url = new URL(`../compute/model-specs/${file}.json`, import.meta.url)
    const { specs } = JSON.parse(readFileSync(url, 'utf8'))
    for (const id of ids) {
      const spec = specs.find(s => s.id === id)
      assert.deepEqual(spec.match, { exact: [id] })
      assert.equal(spec.family, undefined)
    }
  }
})
