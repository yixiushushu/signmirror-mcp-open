// @vitest-environment node
import { expect, test } from 'vitest';
import { rollIChingLine, randomInt, shuffle, generateTrueRandomArray, generateSeed, hashSeed, verifySeedHash, createEntropyTrace, createReplayEntropy, parseSeedHex } from '../src/core/rng.js';
const source = (...words: number[]) => { let i=0; return (a: Uint32Array) => { for(let j=0;j<a.length;j++) a[j]=words[i++ % words.length]; }; };
test('coin parity and changing lines', () => {
 for(const [words,value] of [[[1,1,1],6],[[0,1,1],7],[[0,0,1],8],[[0,0,0],9]] as const) {
 const r=rollIChingLine(source(...words)); expect(r.coins).toEqual(words.map(w=>w%2?2:3)); expect(r.value).toBe(value); expect(r.isChanging).toBe(value===6||value===9);
 }
});
test('rejection sampling, bounds and deterministic uniform residue distribution', () => {
 expect(randomInt(10,source(0xffffffff,0xfffffffa,9))).toBe(9);
 expect(randomInt(1,source(0xffffffff))).toBe(0); expect(randomInt(2**32,source(0xffffffff))).toBe(0xffffffff);
 for(const n of [0,-1,1.5,NaN,Infinity,2**32+1]) expect(()=>randomInt(n)).toThrow(RangeError);
 const bins=Array(10).fill(0), entropy=source(...Array.from({length:10000},(_,i)=>i));
 for(let i=0;i<10000;i++) bins[randomInt(10,entropy)]++;
 expect(bins).toEqual(Array(10).fill(1000));
});
test('shuffle is lossless and leaves input intact',()=>{const a=[1,2,2,3]; const b=shuffle(a,source(0)); expect(a).toEqual([1,2,2,3]); expect(b).not.toBe(a); expect(b.sort()).toEqual(a);});
test('entropy chunks and empty array',()=>{const sizes:number[]=[]; const e=(a:Uint32Array)=>{sizes.push(a.length);a.fill(7);}; expect([...generateTrueRandomArray(32769,e)]).toEqual(Array(32769).fill(7)); expect(sizes).toEqual([16384,16384,1]); expect(generateTrueRandomArray(0,e)).toHaveLength(0); expect(sizes).toHaveLength(3); for(const n of [-1,0.5,NaN]) expect(()=>generateTrueRandomArray(n)).toThrow(RangeError);});
test('seed generation and SHA-256 verification',async()=>{expect(generateSeed(source(0,1,0xabcdef,0xffffffff))).toBe('000000000000000100abcdefffffffff'); const h='ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad'; expect(await hashSeed('abc')).toBe(h); expect(await verifySeedHash('abc',h.toUpperCase())).toBe(true); expect(await verifySeedHash('ABC',h)).toBe(false); for(const bad of ['', 'xyz', 'f'.repeat(63)]) expect(await verifySeedHash('abc',bad)).toBe(false);});
test('trace replays rejected words and complete operations',async()=>{const t=createEntropyTrace(source(0xffffffff,0xfffffffa,9,0,1,2)); const n=randomInt(10,t.entropy), line=rollIChingLine(t.entropy); const proof=await t.proof(); expect(proof.seed).toBe('fffffffffffffffa00000009000000000000000100000002'); expect(proof.sha256).toBe(await hashSeed(proof.seed)); const e=createReplayEntropy(proof.seed); expect(randomInt(10,e)).toBe(n); expect(rollIChingLine(e)).toEqual(line); expect(()=>e(new Uint32Array(1))).toThrow(RangeError); for(const s of ['', '0', 'gggggggg', '00000000 ']) expect(()=>parseSeedHex(s)).toThrow(RangeError); expect([...parseSeedHex('ABCDEF00')]).toEqual([0xabcdef00]);});
