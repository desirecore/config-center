import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import test from 'node:test'

const read = path => JSON.parse(readFileSync(new URL('../compute/' + path + '.json', import.meta.url), 'utf8'))

test('MiniMax H3 Image 标准版按精确 ID 声明文生图与参考图编辑，保留现有接入', () => {
  const id = 'MiniMax-H3-Image'
  const highspeed = id + '-Highspeed'
  const { specs } = read('model-specs/minimax')
  const image = specs.find(row => row.id === id)
  assert.deepEqual(image.match, { exact: [id] })
  assert.deepEqual(image.spec.serviceType, ['image_gen'])
  assert.deepEqual(image.spec.capabilities, ['image_generation', 'image_editing'])
  assert.ok(!specs.some(row => row.id === highspeed || row.match?.exact?.includes(highspeed)))
  assert.deepEqual(specs.find(row => row.id === 'MiniMax-H3').spec.serviceType, ['video_gen'])
  assert.deepEqual(read('v2/compatibility/model-specs/minimax').specs, specs)

  const catalog = read('v2/catalog')
  const shared = catalog.specs.find(row => row.modelRef === 'minimax:' + id)
  assert.deepEqual(shared.facts, image.spec)
  assert.ok(!catalog.accesses.some(access => access.models.some(model =>
    model.modelRef === shared.modelRef || model.apiModelId === id || model.apiModelId === highspeed)))
  for (const file of ['providers/minimax', 'coding-plans/minimax-coding']) {
    const { models } = read(file)
    assert.ok(models.some(model => model.modelName === 'image-01'))
    assert.ok(!models.some(model => model.modelName === id || model.modelName === highspeed))
  }
})

test('GPT Image 2.6 两款精确规格均可识别官方型号与带厂商前缀的名称', () => {
  const { specs } = read('model-specs/openai')
  for (const id of ['gpt-image-2.6-sunburst', 'gpt-image-2.6-flare']) {
    const image = specs.find(row => row.id === id)
    assert.deepEqual(image.match, { exact: [id, 'openai/' + id] })
    assert.deepEqual(image.spec.serviceType, ['image_gen'])
    assert.ok(image.spec.capabilities.includes('image_generation'))
  }
})
