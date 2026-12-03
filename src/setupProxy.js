const { createProxyMiddleware } = require('http-proxy-middleware');

module.exports = function setupProxy(app) {
  app.use(createProxyMiddleware('/scores', {
    target: 'http://127.0.0.1:3002',
  }));
};
