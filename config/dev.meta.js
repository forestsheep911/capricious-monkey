const pj = require('../package.json')
module.exports = {
  name: `${pj.name}`,
  namespace: `https://github.com/${pj.author}/monkey-${pj.name}`,
  match: ['https://mysite.me/*', 'http://localhost:8864/*'],
  grant: ['GM_xmlhttpRequest'],
  connect: ['127.0.0.1', 'localhost'],
}
