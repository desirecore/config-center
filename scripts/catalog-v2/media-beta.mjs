/** 校验标准版 Beta 的媒体 Profile，并确认派生目录符合客户端契约。派生规则见 .github/runtime-publication/derive-media-beta.cjs。 */
import fs from 'node:fs';
import path from 'node:path';
import {createRequire} from 'node:module';
import {fileURLToPath} from 'node:url';
import Ajv from 'ajv';
import addFormats from 'ajv-formats';
import {digest,validateCanonicalSchema} from './compile.mjs';

const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'../..');
const {OVERLAY_FILE,catalogDigest,deriveMediaBeta}=createRequire(import.meta.url)('../../.github/runtime-publication/derive-media-beta.cjs');
const readJson=file=>JSON.parse(fs.readFileSync(path.join(root,file),'utf8'));

/** 与客户端 readMediaProfile 的语义检查一致：任何一条不成立都会让客户端拒收整份 Beta 目录。 */
function assertProfileSemantics({accessId,apiModelId,profile}){
  const fail=detail=>{throw new Error(`Invalid media profile ${accessId}/${apiModelId}: ${detail}`);};
  const {modes,capabilities={}}=profile;
  if(profile.kind==='image'){
    if(modes.includes('image-to-image')&&capabilities.maxForwardedReferenceImages===0)fail('image-to-image needs at least one forwarded image');
    return;
  }
  for(const field of ['duration','seed']){const range=capabilities[field];if(range&&range.minimum>range.maximum)fail(`${field} range is inverted`);}
  const fields=new Set();
  if(modes.includes('image-to-video'))fields.add('first_frame');
  if(capabilities.lastFrame)fields.add('last_frame');
  if(modes.includes('reference-to-video')&&capabilities.maxReferenceImages!==0)fields.add('images');
  if(capabilities.maxReferenceVideos>0)fields.add('reference_videos');
  if(capabilities.maxReferenceAudios>0)fields.add('reference_audios');
  if(capabilities.referenceFileSchemes)fields.add('reference_file');
  if(capabilities.referenceLinkSchemes)fields.add('reference_link');
  for(const {left,right} of capabilities.incompatibleInputs??[]){
    const unsupported=[...left,...right].find(field=>!fields.has(field));
    if(unsupported)fail(`incompatibleInputs names unsupported ${unsupported}`);
    if(left.some(field=>right.includes(field)))fail('incompatibleInputs excludes a field from itself');
  }
  if(capabilities.queryOriginalJob&&!profile.protocol.startsWith('openai-video-'))fail('protocol cannot query the original job');
}

export function validateMediaBeta({catalog=readJson('compute/v2/catalog.json'),manifest=readJson('manifest.json'),overlay=readJson(OVERLAY_FILE)}={}){
  const ajv=new Ajv({allErrors:true,strict:false});addFormats(ajv);
  const validate=ajv.compile(readJson('catalog/v2/media-profiles.beta.schema.json'));
  if(!validate(overlay))throw new Error(`Invalid ${OVERLAY_FILE}: ${JSON.stringify(validate.errors)}`);
  if(catalogDigest(catalog)!==digest(catalog))throw new Error('Media beta derivation must use the catalog compiler canonical JSON');
  const derived=deriveMediaBeta({catalog,manifest,overlay});
  // 作者 Schema 不含编译时写入的 digest。
  const {digest:_digest,...canonical}=derived.catalog;
  validateCanonicalSchema(canonical);
  overlay.profiles.forEach(assertProfileSemantics);
  if(JSON.stringify(catalog).includes('"mediaGeneration"'))throw new Error('Compatible runtime catalog must not contain media profiles');
  return derived;
}

if(process.argv[1]===fileURLToPath(import.meta.url)){
  const derived=validateMediaBeta();
  console.log(`Media beta verified: branch=${derived.branch}; dataVersion=${derived.manifest.presetDataVersion}; digest=${derived.catalog.digest}`);
}
