# 交接说明（Handoff）

## 1. 交付清单

| 类别 | 文件 | 状态 |
| --- | --- | --- |
| 入口 | `index.html` | 自动跳转到首页 |
| 首页 | `assignments/index.html` | 简历 + 作品导航 + 画廊 + 联系 |
| 作品页 | `assignments/index01.html`—`index04.html` | 四个作品详情页，含原作预览 |
| 二级页面 | `assignments/index05.html` | 荣誉与经历 |
| 样式与脚本 | `assets/style.css`、`assets/main.js` | 全站共用 |
| 图片 | `images/` | 个人照、作品影像、四张折纸缩略图 |
| 原作品 | `works/` | 四份作业完整副本 |
| 文档 | `readme.md`、`brief.md`、`plan.md`、`design.md`、`skills.md`、`agent.md`、`handoff.md` | 七份项目文档 |

## 2. 本地预览

双击 `index.html` 即可；如遇浏览器限制，使用本地服务器：

```bash
cd "C:/Users/xt200/Desktop/个人作品集"
python -m http.server 8000
# 打开 http://localhost:8000/
```

## 3. 发布步骤（GitHub Pages）

1. 在 GitHub 新建仓库，例如 `xuetong-portfolio`。
2. 将本目录全部内容上传（保留目录层级）。
3. 仓库 → Settings → Pages → Source 选择 `main` 分支 / `root`。
4. 保存后访问 `https://<用户名>.github.io/xuetong-portfolio/`。
5. 如需自定义域名，在仓库根目录添加 `CNAME` 并在域名商处配置解析。

## 4. 发布步骤（Cloudflare Pages）

1. 登录 Cloudflare Dashboard → Workers & Pages → Create → Pages → 连接 Git 仓库。
2. 构建设置：Framework preset = None；Build command 留空；Build output directory 填 `/`（根目录即站点根）。
3. 部署完成后得到 `https://xxx.pages.dev` 地址，可绑定到课程要求的域名格式。
4. 后续推送 Git 提交即自动重新发布。

## 5. 发布前检查

- [ ] 所有内部链接可点开，四个 iframe 预览正常。
- [ ] 图片、字体回退、折纸幻灯片、齿轮 SVG、霓虹准星、透视网格与终端按钮显示正常。
- [ ] 手机宽度下导航折叠、作品卡片单列、无横向滚动。
- [ ] 手机号与邮箱按本人意愿展示（首页「关于我」与经历页联系区共两处，页脚无联系方式）。
- [ ] 作品三的来源标注与争议说明仍在结尾页。
- [ ] 项目文档中的链接与文件名与实际一致。

## 6. 汇报建议（约 10 分钟）

1. **1 分钟**：首页 Hero + 概念「把想法折成光」，介绍黑色赛博朋克 + 无限流副本设定，现场点开终端输入 `help` / `unlock` 演示交互。
2. **2 分钟**：关于我 —— 专业、绩点、奖学金、学生代表大会与院庆导演经历。
3. **4 分钟**：四份作品，每份 1 分钟：讲清「问题—做法—亮点」，现场点一下原作预览。
4. **1 分钟**：荣誉与经历二级页，展示能力矩阵与完整时间轴。
5. **1 分钟**：交互与文档 —— 终端指令、关卡解锁、准星、筛选、灯箱、翻页、七份文档。
6. **1 分钟**：发布地址与后续计划。

## 7. 后续维护

- 新增作品：复制 `index01.html` 改编号与内容；在首页作品网格新增卡片；在 `main.js` 的 `navLinks` 与页脚索引中登记；把原作放入 `works/`。
- 更换联系方式：搜索 `19335812755` 与 `xt071021_2025@qq.com`，两处页面同步修改。
- 更新头像：替换 `images/profile_anime.png`（动漫化版本，首页档案与画廊共用）；原始证件照仍保留在 `images/profile.jpg`。
- 视觉换肤：修改 `assets/style.css` 顶部 CSS 变量（`--neon-green / --neon-purple / --neon-cyan` 控制霓虹色）；无限流关卡名与终端指令在 `assets/main.js` 的 `levelMap` 与 `runCmd` 中。
