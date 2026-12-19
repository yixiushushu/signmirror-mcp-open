import { rollIChingLine, createReplayEntropy, type EntropySource, type LineValue } from "./rng.js";
import { HEXAGRAMS_BY_KEY } from "../data/hexagrams.js";
import { hexagramUrl } from "../data/canonical-links.js";

export const PALACE_INFO = {
  qian: ["乾宫", "金", "metal"], kan: ["坎宫", "水", "water"], gen: ["艮宫", "土", "earth"], zhen: ["震宫", "木", "wood"],
  xun: ["巽宫", "木", "wood"], li: ["离宫", "火", "fire"], kun: ["坤宫", "土", "earth"], dui: ["兑宫", "金", "metal"],
} as const;
export const PALACE_ORDER = {
  qian: ["111111","011111","001111","000111","000011","000001","000101","111101"],
  kan: ["010010","110010","100010","101010","101110","101100","101000","010000"],
  gen: ["001001","101001","111001","110001","110101","110111","110011","001011"],
  zhen: ["100100","000100","010100","011100","011000","011010","011110","100110"],
  xun: ["011011","111011","101011","100011","100111","100101","100001","011001"],
  li: ["101101","001101","011101","010101","010001","010011","010111","101111"],
  kun: ["000000","100000","110000","111000","111100","111110","111010","000010"],
  dui: ["110110","010110","000110","001110","001010","001000","001100","110100"],
};
export const SHI_BY_STAGE = [6,1,2,3,4,5,4,3];
export const STAGE_NAMES = ["本宫卦（八纯）","一世卦","二世卦","三世卦","四世卦","五世卦","游魂卦","归魂卦"];
export const NAJIA: Record<string, { gan: [string, string]; zhi: [string[], string[]] }> = {
  "111": { gan: ["甲","壬"], zhi: [["子","寅","辰"],["午","申","戌"]] },
  "110": { gan: ["丁","丁"], zhi: [["巳","卯","丑"],["亥","酉","未"]] },
  "101": { gan: ["己","己"], zhi: [["卯","丑","亥"],["酉","未","巳"]] },
  "100": { gan: ["庚","庚"], zhi: [["子","寅","辰"],["午","申","戌"]] },
  "011": { gan: ["辛","辛"], zhi: [["丑","亥","酉"],["未","巳","卯"]] },
  "010": { gan: ["戊","戊"], zhi: [["寅","辰","午"],["申","戌","子"]] },
  "001": { gan: ["丙","丙"], zhi: [["辰","午","申"],["戌","子","寅"]] },
  "000": { gan: ["乙","癸"], zhi: [["未","巳","卯"],["丑","亥","酉"]] },
};
export const GAN = ["甲","乙","丙","丁","戊","己","庚","辛","壬","癸"];
export const ZHI = ["子","丑","寅","卯","辰","巳","午","未","申","酉","戌","亥"];
export const ZHI_ELEMENTS: Record<string, string> = { 子:"水",亥:"水",丑:"土",辰:"土",未:"土",戌:"土",寅:"木",卯:"木",巳:"火",午:"火",申:"金",酉:"金" };
const GENERATES: Record<string, string> = { 金:"水",水:"木",木:"火",火:"土",土:"金" };
const CONTROLS: Record<string, string> = { 金:"木",木:"土",土:"水",水:"火",火:"金" };
export const GODS = ["青龙","朱雀","勾陈","腾蛇","白虎","玄武"];
export const GOD_START = [0,0,1,1,2,3,4,4,5,5];
export const POSITION_NAMES = ["初爻","二爻","三爻","四爻","五爻","上爻"];
const posMod = (n: number, modulus: number) => ((n % modulus) + modulus) % modulus;
export function sunLongitude(t: number): number {
  const longitude = 280.46646 + 36000.76983*t + 0.0003032*t*t;
  const a = (357.52911 + 35999.05029*t - 0.0001537*t*t) * Math.PI/180;
  const equation = (1.914602 - 0.004817*t - 0.000014*t*t)*Math.sin(a) + (0.019993 - 0.000101*t)*Math.sin(2*a) + 0.000289*Math.sin(3*a);
  const omega = 125.04 - 1934.136*t;
  return posMod(longitude + equation - 0.00569 - 0.00478*Math.sin(omega*Math.PI/180), 360);
}
export function termJulianDay(year: number, term: number): number {
  const target = posMod(285 + 15*term, 360);
  let day = 2451579.93 + (year-2000)*365.2422 + (term-2)*(365.2422/24);
  for (let i = 0; i < 8; i++) {
    const t = (day - 2451545)/36525;
    const diff = posMod(sunLongitude(t) - target + 180, 360) - 180;
    if (Math.abs(diff) < 1e-6) break;
    const derivative = (posMod(sunLongitude(t + 0.001/36525) - sunLongitude(t - 0.001/36525) + 180, 360) - 180)/0.002;
    day -= diff/derivative;
  }
  return day;
}
export function ganzhiAt(date: Date) {
  if (!Number.isFinite(date.getTime())) throw new RangeError("Invalid casting date.");
  const julianDay = date.getTime()/86400000 + 2440587.5;
  const beijingDate = new Date(date.getTime() + 8 * 3600_000);
  const year = beijingDate.getUTCFullYear();
  const beijingHour = beijingDate.getUTCHours();
  const beijingDay = Math.floor(julianDay + 0.5 + 480/1440) - 0.5 + (beijingHour >= 23 ? 1 : 0);
  const dayOffset = Math.floor(beijingDay - 2440587.5) + 17;
  const dayGan = posMod(dayOffset, 10), dayZhi = posMod(dayOffset, 12);
  const ganzhiYear = julianDay < termJulianDay(year, 2) ? year - 1 : year;
  const yearGan = posMod(ganzhiYear - 1984, 10), yearZhi = posMod(ganzhiYear - 1984, 12);
  let month = -1;
  for (let term = -2; term <= 24; term += 2) {
    if (julianDay < termJulianDay(year, term)) break;
    month = posMod(term / 2 - 1, 12);
  }
  const monthZhi = (month + 2) % 12;
  const monthGan = ((yearGan % 5)*2 + 2 + posMod(monthZhi - 2, 12)) % 10;
  const hourZhi = Math.floor((beijingHour + 1)/2) % 12;
  const hourGan = ((dayGan % 5)*2 + hourZhi) % 10;
  const xunStart = posMod(dayZhi - dayGan - 2, 12);
  return { yearGanzhi: GAN[yearGan]+ZHI[yearZhi], monthGanzhi: GAN[monthGan]+ZHI[monthZhi], dayGanzhi: GAN[dayGan]+ZHI[dayZhi], hourGanzhi: GAN[hourGan]+ZHI[hourZhi], dayGan: GAN[dayGan], godStartIdx: GOD_START[dayGan], xunkong: [ZHI[xunStart], ZHI[(xunStart+1)%12]] };
}
function palaceFor(key: string) {
  for (const palace of Object.keys(PALACE_ORDER) as (keyof typeof PALACE_ORDER)[]) {
    const stageIndex = PALACE_ORDER[palace].indexOf(key);
    if (stageIndex < 0) continue;
    const [palaceName, palaceElem, palaceElemKey] = PALACE_INFO[palace];
    const shi = SHI_BY_STAGE[stageIndex];
    return { palace, palaceName, palaceElem, palaceElemKey, stageIndex, stageName: STAGE_NAMES[stageIndex], shi, ying: ((shi-1+3)%6)+1 };
  }
  throw new RangeError("Unknown hexagram key.");
}
function kinFor(self: string, other: string) {
  if (self === other) return "兄弟";
  if (GENERATES[other] === self) return "父母";
  if (GENERATES[self] === other) return "子孙";
  if (CONTROLS[other] === self) return "官鬼";
  return "妻财";
}
function branchAt(key: string, index: number) {
  const half = index < 3 ? 0 : 1;
  const entry = NAJIA[key.slice(half*3, half*3+3)];
  const zhi = entry.zhi[half][index%3];
  return { zhi, ganZhi: entry.gan[half]+zhi, elem: ZHI_ELEMENTS[zhi] };
}
function isLiuChong(key: string) {
  return [0,1,2].every(i => posMod(ZHI.indexOf(branchAt(key, i).zhi) - ZHI.indexOf(branchAt(key, i+3).zhi), 12) === 6);
}
export function assembleHexagram(values: readonly number[], date: Date, options?: { includeNajia?: boolean }) {
  if (!Number.isFinite(date.getTime())) throw new RangeError("Expected a valid cast date.");
  if (values.length !== 6 || !values.every(value => [6,7,8,9].includes(value))) throw new RangeError("Exactly six line values (6, 7, 8, 9) are required.");
  const lines = Array.from(values, (value, index) => ({ position: index+1, value: value as LineValue, isYang: value%2 === 1, isChanging: value === 6 || value === 9 }));
  const baseKey = lines.map(line => line.isYang ? "1" : "0").join("");
  const changedKey = lines.map(line => line.isYang !== line.isChanging ? "1" : "0").join("");
  const base = HEXAGRAMS_BY_KEY.get(baseKey)!, changed = HEXAGRAMS_BY_KEY.get(changedKey)!;
  const result = { baseKey, changedKey, baseHexagram: { ...base, url: hexagramUrl(base) }, changedHexagram: { ...changed, url: hexagramUrl(changed) }, lines, movingPositions: lines.filter(line => line.isChanging).map(line => line.position), castAtIso: date.toISOString(), timezoneNote: "UTC+8 (Asia/Shanghai) for traditional GanZhi & solar-term boundaries" as const };
  if (options?.includeNajia === false) return { ...result, najia: undefined };
  const ganzhiInfo = ganzhiAt(date), basePalace = palaceFor(baseKey), changedPalace = palaceFor(changedKey);
  const rows = lines.map((line, index) => {
    const baseRow = branchAt(baseKey, index), changedRow = branchAt(changedKey, index);
    return { index, posName: POSITION_NAMES[index], god: GODS[(ganzhiInfo.godStartIdx+index)%6], kin: kinFor(basePalace.palaceElem, baseRow.elem), ganZhi: baseRow.ganZhi, elem: baseRow.elem, isShi: line.position === basePalace.shi, isYing: line.position === basePalace.ying, isKong: ganzhiInfo.xunkong.includes(baseRow.zhi), changedGanZhi: changedRow.ganZhi, changedKin: kinFor(basePalace.palaceElem, changedRow.elem), changedKong: ganzhiInfo.xunkong.includes(changedRow.zhi) };
  });
  return { ...result, najia: { basePalace, changedPalace, rows, ganzhiInfo, baseLiuChong: isLiuChong(baseKey), changedLiuChong: isLiuChong(changedKey) } };
}
export function castIChing(date: Date, entropy?: EntropySource, options?: { includeNajia?: boolean }) {
  const rolls = Array.from({ length: 6 }, () => rollIChingLine(entropy));
  const result = assembleHexagram(rolls.map(roll => roll.value), date, options);
  return { ...result, lines: result.lines.map((line, i) => ({ ...line, coins: rolls[i].coins })) };
}
export function replayIChingFromSeed(seedHex: string, date: Date, options?: { includeNajia?: boolean }) {
  return castIChing(date, createReplayEntropy(seedHex), options);
}
