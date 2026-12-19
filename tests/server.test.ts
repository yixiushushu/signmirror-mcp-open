// @vitest-environment node
import { spawn, execFileSync } from 'node:child_process';
import { existsSync } from 'node:fs';
import { createInterface } from 'node:readline';
import { fileURLToPath } from 'node:url';
import { expect,test } from 'vitest';
const root=fileURLToPath(new URL('../',import.meta.url));
test('real MCP stdio lifecycle and all six tools',async()=>{
 if(!existsSync(new URL('../dist/index.js',import.meta.url)))execFileSync('npm',['run','build'],{cwd:root});
 const child=spawn(process.execPath,['dist/index.js'],{cwd:root,stdio:['pipe','pipe','pipe']});
 let id=0,stderr=''; const pending=new Map<number,{resolve:(v:any)=>void,reject:(e:Error)=>void,timer:ReturnType<typeof setTimeout>}>();
 child.stderr.on('data',b=>stderr+=b.toString());
 const fail=(e:Error)=>{for(const p of pending.values()){clearTimeout(p.timer);p.reject(e);}pending.clear();};
 child.on('error',fail);child.on('exit',code=>fail(new Error(`Server exited ${code}: ${stderr}`)));
 const lines=createInterface({input:child.stdout}); lines.on('line',line=>{try{const r=JSON.parse(line),p=pending.get(r.id);if(p){clearTimeout(p.timer);pending.delete(r.id);if(r.error)p.reject(new Error(JSON.stringify(r.error)));else p.resolve(r.result);}}catch(e){fail(e as Error);}});
 const request=(method:string,params:object={})=>new Promise<any>((resolve,reject)=>{const n=++id;const timer=setTimeout(()=>{pending.delete(n);reject(new Error(`Timeout ${method}: ${stderr}`));},10000);pending.set(n,{resolve,reject,timer});child.stdin.write(JSON.stringify({jsonrpc:'2.0',id:n,method,params})+'\n');});
 const call=async(name:string,args:object)=>{const r=await request('tools/call',{name,arguments:args});expect(r.isError).not.toBe(true);const p=JSON.parse(r.content.find((c:any)=>c.type==='text').text);expect(p.is_prediction).toBe(false);expect(p.algorithm_version).toBe('1.0.0');expect(p.source_url).toMatch(/^https:\/\/signmirror\.com\/en/);return p;};
 try{
 const init=await request('initialize',{protocolVersion:'2025-11-25',capabilities:{},clientInfo:{name:'vitest',version:'1.0.0'}});expect(init.protocolVersion).toBe('2025-11-25');
 child.stdin.write(JSON.stringify({jsonrpc:'2.0',method:'notifications/initialized'})+'\n');
 const names=['iching_cast','iching_calculate','lenormand_draw','lenormand_pair','verify_seed','list_signmirror_catalog'];const list=await request('tools/list');expect(list.tools.map((t:any)=>t.name).sort()).toEqual(names.sort());
 const date='2026-01-01T00:00:00Z';const cast=await call('iching_cast',{cast_at_iso:date});expect(cast.lines).toHaveLength(6);
 const calc=await call('iching_calculate',{lines:cast.lines.map((l:any)=>l.value),cast_at_iso:date});expect(calc.baseKey).toBe(cast.baseKey);expect(calc.najia).toEqual(cast.najia);
 const draw=await call('lenormand_draw',{spread_id:'line3'});expect(draw.cards).toHaveLength(3);
 const pair=await call('lenormand_pair',{first:'book',second:'crossroads'});expect(pair.ordered_pair).toHaveLength(2);
 const verified=await call('verify_seed',{seed_hex:cast.seed_proof.seed,expected_sha256:cast.seed_proof.sha256,replay_mode:'iching',cast_at_iso:date});expect(verified.verified).toBe(true);const {seed_proof,...original}=cast;expect({...original,...verified.replay}).toEqual(original);
 const catalog=await call('list_signmirror_catalog',{});expect(catalog.hexagrams).toHaveLength(64);expect(catalog.cards).toHaveLength(36);
 for(const [name,args] of [['lenormand_pair',{first:'rider',second:'rider'}],['iching_cast',{cast_at_iso:'invalid'}]] as const)expect((await request('tools/call',{name,arguments:args})).isError).toBe(true);
 }finally{lines.close();child.stdin.end();if(child.exitCode===null){const exited=new Promise<void>(resolve=>child.once('exit',()=>resolve()));child.kill();await exited;}fail(new Error('Test finished'));}
},60000);
