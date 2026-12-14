import { test } from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { cpSync, mkdirSync, mkdtempSync, readFileSync, rmSync } from 'node:fs'
import { createRequire } from 'node:module'
import { tmpdir } from 'node:os'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { digest } from '../scripts/catalog-v2/compile.mjs'
import { validateMediaBeta } from '../scripts/catalog-v2/media-beta.mjs'

const repository = fileURLToPath(new URL('../', import.meta.url))
const tool = join(repository, '.github/runtime-publication/derive-media-beta.cjs')
const { deriveMediaBeta, OVERLAY_FILE } = createRequire(import.meta.url)(tool)
const read = file => JSON.parse(readFileSync(join(repository, file), 'utf8'))
const catalog = read('compute/v2/catalog.json')
const manifest = read('manifest.json')
const overlay = read(OVERLAY_FILE)
const changed = patch => {
  const next = structuredClone(overlay)
  patch(next)
  return next
}

test('media beta publishes only profiles, publication state and the composed data version', () => {
  const derived = validateMediaBeta()
  assert.equal(derived.manifest.presetDataVersion, manifest.presetDataVersion * 1000 + overlay.revision)
  assert.deepEqual({ ...derived.manifest, presetDataVersion: manifest.presetDataVersion }, manifest)
  assert.deepEqual(derived.catalog.publication, { state: 'published', requiredClientVersion: overlay.requiredClientVersion })

  const restored = structuredClone(derived.catalog)
  const published = []
  for (const access of restored.accesses) {
    for (const model of access.models) {
      const profile = model.request.constraints?.mediaGeneration
      if (!profile) continue
      published.push({ accessId: access.id, apiModelId: model.apiModelId, profile })
      delete model.request.constraints.mediaGeneration
      if (!Object.keys(model.request.constraints).length) delete model.request.constraints
    }
  }
  const order = entry => `${entry.accessId}/${entry.apiModelId}`
  assert.deepEqual(published.sort((a, b) => order(a).localeCompare(order(b))),
    overlay.profiles.map(({ sources: _sources, ...entry }) => entry).sort((a, b) => order(a).localeCompare(order(b))))
  restored.publication = catalog.publication
  restored.digest = catalog.digest
  assert.deepEqual(restored, catalog)
  const { digest: recorded, ...content } = derived.catalog
  assert.equal(recorded, digest(content))
})

test('compatible runtime data stays free of media profiles', () => {
  assert.equal(catalog.publication.state, 'candidate')
  assert.doesNotMatch(readFileSync(join(repository, 'compute/v2/catalog.json'), 'utf8'), /mediaGeneration/)
  const leaked = structuredClone(catalog)
  leaked.accesses[0].models[0].request.constraints = { mediaGeneration: overlay.profiles[0].profile }
  assert.throws(() => validateMediaBeta({ catalog: leaked }), /must not contain media profiles/)
})

test('media beta rejects profiles that clients or adapters cannot use', () => {
  const rejects = (patch, pattern) => assert.throws(() => validateMediaBeta({ overlay: changed(patch) }), pattern)
  const video = next => next.profiles.find(entry => entry.profile.kind === 'video' && entry.profile.capabilities?.incompatibleInputs)
  rejects(next => { next.profiles[0].accessId = 'provider-missing' }, /must match exactly one catalog model/)
  rejects(next => { next.profiles.push(structuredClone(next.profiles[0])) }, /duplicate media profile/)
  rejects(next => { Object.assign(next.profiles[0], { accessId: 'provider-kling-001', apiModelId: 'kling-v3', profile: { ...video(next).profile } }) }, /unsupported protocol/)
  // 百炼套餐接入没有开放 video_gen，登记后客户端会直接报错。
  rejects(next => { Object.assign(video(next), { accessId: 'provider-dashscope-token-plan-001', apiModelId: 'happyhorse-1.1-t2v' }) }, /requires the video_gen service/)
  rejects(next => { next.profiles[0].profile.kind = 'video' }, /requires the video_gen service/)
  rejects(next => { next.profiles[0].profile.protocol = 'future-protocol' }, /Invalid catalog\/v2\/media-profiles/)
  rejects(next => { next.profiles[0].profile.unknown = true }, /Invalid V2 schema/)
  rejects(next => { delete video(next).profile.capabilities.maxReferenceVideos }, /names unsupported reference_videos/)
  rejects(next => { video(next).profile.capabilities.queryOriginalJob = true }, /cannot query the original job/)
  rejects(next => { next.branch = 'runtime' }, /Invalid catalog\/v2\/media-profiles/)
  rejects(next => { next.revision = 1000 }, /Invalid catalog\/v2\/media-profiles/)
})

test('version composition stays monotonic across data and profile updates', () => {
  const version = (presetDataVersion, revision) =>
    deriveMediaBeta({ catalog, manifest: { ...manifest, presetDataVersion }, overlay: { ...overlay, revision } }).manifest.presetDataVersion
  assert.ok(version(146, 2) > version(146, 1))
  assert.ok(version(147, 1) > version(146, 999))
})

test('command rewrites only the catalog and manifest of the given checkout', t => {
  const directory = mkdtempSync(join(tmpdir(), 'config-center-media-beta-'))
  t.after(() => rmSync(directory, { recursive: true, force: true }))
  for (const file of ['compute/v2/catalog.json', 'manifest.json', OVERLAY_FILE]) {
    mkdirSync(dirname(join(directory, file)), { recursive: true })
    cpSync(join(repository, file), join(directory, file))
  }
  const receipt = JSON.parse(execFileSync(process.execPath, [tool, directory], { encoding: 'utf8' }))
  const derived = validateMediaBeta()
  assert.deepEqual(receipt, { branch: overlay.branch, dataVersion: derived.manifest.presetDataVersion, files: ['compute/v2/catalog.json', 'manifest.json'] })
  assert.deepEqual(JSON.parse(readFileSync(join(directory, 'compute/v2/catalog.json'), 'utf8')), derived.catalog)
  assert.deepEqual(JSON.parse(readFileSync(join(directory, 'manifest.json'), 'utf8')), derived.manifest)
  assert.deepEqual(JSON.parse(readFileSync(join(directory, OVERLAY_FILE), 'utf8')), overlay)
})
