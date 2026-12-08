# 薛彤 · 个人简历 + 作品集展示网站

一个以黑色为底、霓虹绿紫为主色的赛博朋克风个人作品展示网站，融合折纸机械与「无限流副本」叙事：系统状态条、关卡编号、透视网格、可输入指令的终端、霓虹准星与节点解锁提示贯穿全站；首页右侧是一组会自动轮播、可拖拽、可点开预览原作的折纸作品幻灯片。用于网络与新媒体课程第 17—18 周课堂汇报作品展示。

## 一句话简介

把个人简历、四份代表性网页作业与三段重要经历，折成一本可以点击、翻页、筛选、放大、会动的作品集。

## 目录结构

```
个人作品集/
├── index.html                 # 站点入口（自动跳转到 assignments/index.html）
├── assignments/
│   ├── index.html             # 首页：个人简历 + 作品集 + 影像画廊
│   ├── index01.html           # 作品一：基督山伯爵经典名著讲解
│   ├── index02.html           # 作品二：薛彤的知识库
│   ├── index03.html           # 作品三：雾都迷案（开膛手杰克）
│   ├── index04.html           # 作品四：传播学知识圣诞树（Vibe Coding）
│   └── index05.html           # 二级页面：荣誉与经历
├── assets/
│   ├── style.css              # 全站共用视觉规范（绿紫折纸 + 科幻机械）
│   └── main.js                # 全站共用交互（导航/动效/折纸幻灯片/筛选/灯箱/翻页）
├── images/                    # 个人照片、作品影像素材、四张折纸风作品缩略图
├── works/                     # 四份原作品的完整副本（可直接打开）
│   ├── assignment1/           # 含 images / videos / audios
│   ├── knowledge-base/
│   ├── jack/
│   └── vibe-coding/
├── brief.md                   # 任务书解读
├── plan.md                    # 项目计划
├── design.md                  # 设计规范
├── skills.md                  # 技能清单
├── agent.md                   # Agent 协作行为准则
└── handoff.md                 # 交接说明与发布指南
```

## 本地运行

- 直接双击根目录 `index.html` 或 `assignments/index.html` 即可浏览。
- 建议用本地服务器预览，避免个别浏览器对 `file://` 的限制：

```bash
cd 个人作品集
python -m http.server 8000
# 浏览器打开 http://localhost:8000/
```

## 作品索引

| 编号 | 作品 | 详情页 | 原作 |
| --- | --- | --- | --- |
| 01 | 《基督山伯爵》经典名著讲解 | `assignments/index01.html` | `works/assignment1/index.html` |
| 02 | 薛彤的知识库 · 智能传播 | `assignments/index02.html` | `works/knowledge-base/index.html` |
| 03 | 雾都迷案 · 开膛手杰克 | `assignments/index03.html` | `works/jack/index.html` |
| 04 | 传播学知识圣诞树 · Vibe Coding | `assignments/index04.html` | `works/vibe-coding/index.html` |

## 内容说明

- 简历信息来自本人提供的 `D:\模板\个人简历.docx`，并补充了校级三等奖学金、院学生代表大会组织、院庆导演三项经历。
- 影像画廊含本人证件照 1 张与作品一中的章节素材 4 张，共 5 张。
- 作品三涉及历史悬案，原作在结尾页逐条列出 BBC、Britannica、英国国家档案馆等来源；不指认任何嫌疑人为凶手，争议处均明确标注。
- 本站为个人课程作业展示，字体通过 Google Fonts 引入，若网络不可用会自动回退到系统楷体/宋体。

## 发布

详见 `handoff.md`。静态站点可直接托管到 GitHub Pages 或 Cloudflare Pages，无后端依赖。
