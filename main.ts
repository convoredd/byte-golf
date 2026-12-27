import{readFileSync as r,writeFileSync as w,readdirSync as d}from'fs'
let f=d('/input').find(x=>x.endsWith('.in'))
w('/output/'+f.slice(0,-3)+'.out',(r('/input/'+f)+'').replace(/([^\n])([^\n])/gu,'$2$1'))
