import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
test('development server does not expose the source checkout to LAN by default',()=>{
 const {scripts}=JSON.parse(readFileSync(new URL('../package.json',import.meta.url),'utf8'));
 assert.match(scripts.dev,/--bind 127\.0\.0\.1(?:\s|$)/);
});
