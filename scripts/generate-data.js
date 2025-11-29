/**
 * Simple node script to expand sample startups file.
 * Usage: node scripts/generate-data.js
 */
const fs = require('fs')
const path = require('path')

const base = JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'data', 'startups.json'), 'utf8'))
const output = []
for (let i=0;i<50;i++){
  const b = base[i % base.length]
  const item = Object.assign({}, b)
  item.id = item.slug + '-' + i
  item.slug = item.slug + '-' + i
  item.name = item.name + ' ' + (i+1)
  item.founded_year = 2015 + (i % 10)
  item.funding_usd = (i+1) * 100000
  output.push(item)
}
fs.writeFileSync(path.join(__dirname, '..', 'data', 'startups-expanded.json'), JSON.stringify(output, null, 2))
console.log('wrote data/startups-expanded.json')
