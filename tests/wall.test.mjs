// Node 24. Exercise the actual calculator without mounting the React page.
import {readFileSync} from 'node:fs';
import {stripTypeScriptTypes} from 'node:module';
import assert from 'node:assert/strict';
import vm from 'node:vm';
const src=readFileSync(new URL('../app/page.tsx',import.meta.url),'utf8');
const code=stripTypeScriptTypes(src.slice(src.indexOf('const WATER_POINTS'),src.indexOf('function FormulaBlock')));
const calc=vm.runInNewContext(code+'; (overrides,props=null)=>calculate({...DEFAULT_INPUTS,...overrides},"water",props)');
assert.equal(calc({}).plateAverage.toFixed(1),'32.1');
assert.equal(calc({}).phaseWarning,false);
assert.equal(calc({flowRate:'0'}).valid,false);
assert.equal(calc({efficiency:'100'}).heatFlux,0);
const hot=calc({outputPower:'30000',channelLength:'50'});
assert.ok(hot.phaseWarning && hot.warnings[0].includes('平均壁溫'));
assert.ok(hot.outletTemp<37 && hot.plateAverage>136 && hot.wallScreen>hot.plateAverage);
assert.ok(Math.abs(hot.heatFlux-1250/.0015)<1e-6);
const pg=calc({},{kind:'MPG',cp:3900,rho:1020,k:.5,mu:.002});
assert.ok(pg.phaseWarning && pg.warnings[0].includes('未提供沸點'));
console.log(hot.plateAverage,hot.wallScreen,hot.heatFlux);
