# 练习一：HelloWorld 网站（Node.js，无数据库）

## 项目文件

```
helloworld/
├── server.js      # Express 服务器，访问首页显示 Hello World + 名字 + 服务器时间
├── package.json    # 依赖清单
├── vercel.json     # Vercel 部署配置
└── README.md
```

## 本地运行

```bash
npm install
npm start
```

浏览器打开 http://localhost:3000 ，页面应显示：

- “Hello World！我是【你的名字】，我的第一个 AI 开发的网站”
- 当前服务器时间

> 上线前请先打开 `server.js`，把 `MY_NAME = '你的名字'` 改成自己的姓名/昵称。

## 推送到 GitHub

1. 在 GitHub 网页新建仓库：右上角 “+” → New repository，仓库名填 `helloworld-你的名字`，选 **Public**，**不要**勾选 “Add a README file”，Create repository。
2. 在本项目文件夹终端执行（把地址换成自己的仓库）：

```bash
git init
git add .
git commit -m "练习一：HelloWorld 网站"
git branch -M main
git remote add origin https://github.com/你的用户名/helloworld-你的名字.git
git push -u origin main
```

首次 push 会弹窗要求登录 GitHub，浏览器授权即可；若认证失败，把报错信息贴给 AI 让它给解决办法。

## 部署到 Vercel

1. 打开 https://vercel.com ，用 GitHub 账号登录。
2. Add New → Project → 在仓库列表找到 `helloworld-你的名字` → Import。
3. Framework 选 **Other**，保持默认配置 → Deploy。
4. 等待约 1 分钟，得到 `helloworld-xxx.vercel.app` 形式的网址，浏览器打开能看到 Hello World 页面即成功。

## 验收提交

- [ ] GitHub 仓库中能看到 `server.js` 等代码
- [ ] Vercel 网址公网可访问，页面内容正确

提交：Vercel 网址 + GitHub 仓库地址。
