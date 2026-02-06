// 定义KV命名空间（后续Cloudflare后台配置）
export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    // 匹配/api/submit接口，处理表单提交
    if (url.pathname === '/api/submit' && request.method === 'POST') {
      const formData = await request.formData();
      const name = formData.get('name');
      const msg = formData.get('msg');
      const id = Date.now().toString(); // 唯一ID
      
      // 存入Cloudflare KV（key=id，value=留言内容）
      await env.MY_KV.put(id, JSON.stringify({name, msg, time: new Date().toLocaleString()}));
      // 返回成功结果
      return new Response(JSON.stringify({code: 200, msg: '提交成功！'+name}));
    }
    // 其他请求返回前端静态页面
    return fetch(request);
  }
};