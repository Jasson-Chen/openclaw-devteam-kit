function handler(event) {
  var request = event.request;
  var uri = request.uri;

  // 目录请求重写为 index.html（处理 /path/ 或 /path 结尾无扩展名的情况）
  if (uri.endsWith('/')) {
    request.uri = uri + 'index.html';
    return request;
  }
  // 无扩展名的路径也尝试加 /index.html
  if (uri !== '/' && !uri.includes('.')) {
    request.uri = uri + '/index.html';
    return request;
  }

  // .md 文件重定向到 viewer 渲染
  if (uri.endsWith('.md')) {
    if (request.querystring && request.querystring.raw) {
      return request;
    }
    var response = {
      statusCode: 302,
      statusDescription: 'Found',
      headers: {
        'location': { value: '/viewer.html?doc=' + encodeURIComponent(uri) },
        'cache-control': { value: 'no-cache' }
      }
    };
    return response;
  }

  return request;
}
