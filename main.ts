import*as f from'fs'
let n=f.readdirSync('/input').find(x=>x.endsWith('.in'))
f.writeFileSync('/output/'+n.slice(0,-2)+'out',f.readFileSync('/input/'+n,'utf8').replace(/([^\n])([^\n])/gu,'$2$1'))
