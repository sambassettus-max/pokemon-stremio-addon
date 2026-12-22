const http = require('http');
const data = require('./data.json');

const manifest = {
  id: 'community.pokemon.collection.sam',
  version: '1.0.0',
  name: 'Pokemon Collection | بوكيمون',
  description: 'كل بوكيمون في حتة واحدة: المسلسلات والأفلام مرتبة. كتالوج بس — التشغيل من إضافاتك الحالية. All Pokemon series and movies in one place (catalog only).',
  types: ['series', 'movie'],
  resources: ['catalog'],
  idPrefixes: ['tt'],
  catalogs: [
    { type: 'series', id: 'pokemon-series', name: 'بوكيمون — المسلسلات', extra: [{ name: 'search', isRequired: false }] },
    { type: 'movie', id: 'pokemon-movies', name: 'بوكيمون — الأفلام', extra: [{ name: 'search', isRequired: false }] }
  ],
  behaviorHints: { configurable: false, configurationRequired: false }
};

function send(res, obj) {
  const body = JSON.stringify(obj);
  res.writeHead(200, {
    'Content-Type': 'application/json; charset=utf-8',
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Headers': '*',
    'Cache-Control': 'public, max-age=3600'
  });
  res.end(body);
}

const server = http.createServer((req, res) => {
  const url = decodeURIComponent(req.url.split('?')[0]);
  if (url === '/' || url === '/health') {
    res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
    return res.end(`<h1>Pokemon Collection | بوكيمون</h1><p>${data.series.length} series, ${data.movie.length} movies.</p><p>Install in Stremio with this manifest URL: <code>/manifest.json</code></p>`);
  }
  if (url === '/manifest.json') return send(res, manifest);

  // /catalog/{type}/{id}.json  or  /catalog/{type}/{id}/search={q}.json
  const m = url.match(/^\/catalog\/(series|movie)\/(pokemon-series|pokemon-movies)(?:\/(.+))?\.json$/);
  if (m) {
    const [, type, , extra] = m;
    let metas = data[type] || [];
    if (extra) {
      const sm = extra.match(/search=([^&]+)/);
      if (sm) {
        const q = sm[1].toLowerCase();
        metas = metas.filter(x => x.name.toLowerCase().includes(q) || q.includes('pokemon') || q.includes('pokémon') || q.includes('بوكيمون'));
      }
    }
    return send(res, { metas });
  }
  res.writeHead(404, { 'Content-Type': 'application/json', 'Access-Control-Allow-Origin': '*' });
  res.end(JSON.stringify({ error: 'not found' }));
});

const port = process.env.PORT || 7000;
server.listen(port, () => console.log(`Pokemon Collection addon listening on ${port}`));
