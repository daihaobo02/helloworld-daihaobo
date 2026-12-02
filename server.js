// 练习一：HelloWorld 网站（Node.js + Express，无数据库）
// 运行：npm install 后执行 npm start，浏览器访问 http://localhost:3000

const express = require('express');
const app = express();

const PORT = process.env.PORT || 3000;

const MY_NAME = 'daihaobo';

app.get('/', (req, res) => {
  // 当前服务器时间（东八区）
  const now = new Date().toLocaleString('zh-CN', {
    timeZone: 'Asia/Shanghai',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false,
  });

  res.send(`<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Hello World</title>
  <style>
    * { margin: 0; padding: 0; box-sizing: border-box; }
    body {
      min-height: 100vh;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      font-family: -apple-system, "PingFang SC", "Microsoft YaHei", sans-serif;
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      color: #fff;
      padding: 24px;
      text-align: center;
    }
    h1 { font-size: 2.2rem; margin-bottom: 16px; }
    p { font-size: 1.1rem; opacity: 0.9; }
    .time { margin-top: 24px; font-size: 1rem; opacity: 0.75; }
  </style>
</head>
<body>
  <h1>Hello World！我是${MY_NAME}，我的第一个 AI 开发的网站</h1>
  <p>这是我用低代码（AI 助理）方式完成的第一个 Node.js 网站。</p>
  <p class="time">当前服务器时间：${now}</p>
</body>
</html>`);
});

app.listen(PORT, () => {
  console.log(`网站已启动：http://localhost:${PORT}`);
});

// 供 Vercel 作为 Serverless 函数导出
module.exports = app;
