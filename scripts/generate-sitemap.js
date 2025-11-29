const fs = require('fs')
const path = require('path')
const startups = JSON.parse(fs.readFileSync(path.join(__dirname,'..','data','startups-full.json'),'utf8'))
const urls = startups.map(s => `<url><loc>https://example.vercel.app/startups/${s.slug}</loc><changefreq>monthly</changefreq></url>`)
const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>`
fs.writeFileSync(path.join(__dirname,'..','sitemap.xml'), xml)
console.log('sitemap.xml generated')
