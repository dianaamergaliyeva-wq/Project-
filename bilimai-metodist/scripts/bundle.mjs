import fs from 'node:fs'
const files=Object.fromEntries(fs.readdirSync('client').map(k=>['/'+k,fs.readFileSync('client/'+k,'utf8')]))
fs.writeFileSync('worker/index.js','const assets='+JSON.stringify(files)+';\n'+fs.readFileSync('worker/api.mjs','utf8'))
