import assert from 'node:assert/strict';
import * as api from './src/index.mjs';
assert.equal(api.css({brand:{base:'#aabbcc'}}),':root{--brand-base:#aabbcc;}');
assert.throws(()=>api.css({bad:'red'}));
assert.throws(()=>api.css({a:{b:'#000000'},'a-b':'#000000'}));
