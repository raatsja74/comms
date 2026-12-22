'use strict';

// No network or service mutations. Adapter-provided flags are not inferred from
// sender display names, forwarded text, or quoted instructions.
const TYPES = new Set(['task','capture','handoff','review','context','memory','notes','rules','assets','report']);
const LABELS = {task:'Notes/Tasks',handoff:'Notes/Handoffs',capture:'Notes/Captures',reference:'Notes/Captures',report:'Notes/Reports',review:'Notes/Review'};
function route(event, config, seen = new Set()) {
  if (!event || typeof event !== 'object' || Array.isArray(event)) throw new TypeError('Event must be an object');
  const {source, id, channel, subject = '', body = '', text = '', attachmentCount = 0} = event;
  const result = (disposition, kind, owner, reason) => ({
    disposition, kind, owner:owner || null, proposedLabel:channel === 'email' && disposition !== 'ignore' ? LABELS[kind] || 'Notes/Review' : null,
    reason, execute:false
  });
  const review = reason => result('review','review',config.owners.review,reason);
  if (typeof source !== 'string' || !source.trim() || typeof id !== 'string' || !id.trim()) return review('missing stable source ID');
  const key = JSON.stringify([source,id]);
  if (seen.has(key)) return result('ignore','duplicate',null,'already seen in this batch');
  seen.add(key);
  if (event.bridgeGenerated === true) return result('ignore','bridge',null,'bridge replay');
  if (!['email','chat','capture'].includes(channel)) return review('unknown channel');
  if (event.ownerAuthorized !== true || event.forwarded === true) return review('unverified instruction origin');
  if (![subject,body,text].every(v => typeof v === 'string') || !Number.isInteger(attachmentCount) || attachmentCount < 0) return review('invalid event fields');
  let kind, receiver, payload;
  if (channel === 'email') {
    const match = /^#([a-z]+)\s*\|\s*@([a-z0-9-]+)\s*\|\s*([^|\r\n]+)\s*\|\s*#from\/([a-z0-9-]+)$/i.exec(subject.trim());
    if (!match || !TYPES.has(match[1].toLowerCase()) || !match[3].trim()) return review('malformed or unsupported subject');
    kind = match[1].toLowerCase(); receiver = match[2].toLowerCase();
    payload = body.trim().length > 0 || attachmentCount > 0;
  } else {
    const match = /^(#capture(?:[ \t]+ref)?|#screenshot|#clipboard|#[a-z]+)(?=\s|$)/i.exec(text.trim());
    if (!match) return result('ignore','ordinary-chat',null,'no explicit intent');
    const tag = match[1].toLowerCase().replace(/\s+/g,' ');
    kind = tag === '#capture ref' ? 'reference' : tag.slice(1);
    if (!TYPES.has(kind) && !['reference','screenshot','clipboard'].includes(kind)) return review('unsupported tag');
    payload = text.trim().slice(match[0].length).trim().length > 0 || body.trim().length > 0 || attachmentCount > 0;
  }
  if (!payload) return review('missing content or attachment');
  const role = {capture:'intake',reference:'reference',screenshot:'screenshots',clipboard:'clipboard'}[kind] || kind;
  const owner = receiver || config.owners[role];
  if (!owner || !config.agents.includes(owner)) return review('missing or unknown owner');
  if (config.conflicted.includes(owner)) return review('owner mapping requires reconciliation');
  if (owner === 'agents' && kind !== 'context') return review('broadcast cannot own an action');
  const disposition = ['reference','screenshot','clipboard','notes','assets'].includes(kind) ? 'file-suggestion' : kind === 'review' ? 'review' : 'route-suggestion';
  return result(disposition,kind,owner,'confirm destination and scope before execution');
}
function validateConfig(config) {
  if (!config || typeof config.owners !== 'object' || config.owners === null || !Array.isArray(config.agents) || !Array.isArray(config.conflicted)) throw new TypeError('Invalid routing config');
  if (!config.agents.every(v => typeof v === 'string') || !config.conflicted.every(v => typeof v === 'string')) throw new TypeError('Invalid agent role list');
  return config;
}
function routeBatch(events, config) {
  validateConfig(config);
  if (!Array.isArray(events)) throw new TypeError('Expected an array of events');
  const seen = new Set();
  return events.map((event, eventIndex) => ({eventIndex, ...route(event, config, seen)}));
}
module.exports = { routeBatch };
if (require.main === module) {
  try {
    const fs = require('node:fs');
    if (process.argv.length !== 4) throw new Error('Usage: node route.cjs CONFIG EVENTS');
    const config = JSON.parse(fs.readFileSync(process.argv[2], 'utf8'));
    const events = JSON.parse(fs.readFileSync(process.argv[3], 'utf8'));
    process.stdout.write(JSON.stringify(routeBatch(events, config), null, 2) + '\n');
  } catch (err) {
    // Avoid leaking private file paths or input data in a public log.
    process.stderr.write('Routing failed: check config and event format.\n');
    process.exitCode = 1;
  }
}
