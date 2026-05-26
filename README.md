# NAR Studio Website - Supabase Cloud CMS 版

这个版本已经接入 Supabase 云端数据库。

## 本地运行

```bash
npm install
npm run dev
```

浏览器打开：

```txt
http://localhost:5173/
```

后台入口：

```txt
http://localhost:5173/?admin=nar
```

## 使用后台

1. 打开 `?admin=nar`
2. 点右下角 `STUDIO CMS`
3. 修改文字、图片、作品等内容
4. 点顶部的 `保存到云端`
5. 其他设备或线上网站刷新后会读取 Supabase 云端内容

## 发布

```bash
npm run build
```

生成的 `dist` 文件夹可以发布到 Vercel / Netlify。

## Supabase 信息

当前项目已内置：

```txt
SUPABASE_URL = https://rbdjzyanpyxsiqsgppyq.supabase.co
SUPABASE_ANON_KEY = sb_publishable_Kme-UhksagtxXVgnN4c1Ew_YULfvrQY
```

注意：这个是 publishable key，可以放在前端。不要把 Supabase 的数据库密码或 secret key 放进代码。
