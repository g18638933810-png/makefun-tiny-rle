// Tiny RLE: run-length encodes each input line.
import{readdirSync as r,readFileSync as f,writeFileSync as w,mkdirSync as m}from'fs';m('/output',{recursive:true});for(let x of r('/input'))w('/output/'+x.replace('.in','.out'),f('/input/'+x,'utf8').trim().split('\n').slice(1).map(s=>s.replace(/(.)\1*/g,(a,c)=>a.length+c)).join('\n'))
