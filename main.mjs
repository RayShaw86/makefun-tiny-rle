// Tiny RLE: run-length encode each of T uppercase strings.
// Regex matches each maximal run; replace emits <count><char>.
// Reads /input/<id>.in -> /output/<id>.out, stdin/stdout fallback.
// Example: AAABBC -> 3A2B1C.
import fs from'fs';
const solve=t=>t.trim().split(/\s+/).slice(1).map(s=>s.replace(/(.)\1*/g,m=>m.length+m[0])).join('\n');
let f=fs.existsSync('/input')?fs.readdirSync('/input').filter(x=>x.endsWith('.in')):[];
if(f.length){fs.mkdirSync('/output',{recursive:true});for(const x of f)fs.writeFileSync('/output/'+x.slice(0,-3)+'.out',solve(fs.readFileSync('/input/'+x,'utf8')))}
else console.log(solve(fs.readFileSync(0,'utf8')))
