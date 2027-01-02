/*
 * 个人网站模板内容配置
 *
 * 交付客户时，优先修改这个文件。
 * 页面结构、样式和交互已经写在 index.html、styles.css、script.js 中。
 * 文本可以直接替换，项目和笔记可以增删对象。
 */
window.SITE_CONFIG = {
  brand: {
    alias: "YORIN",
    name: "幽林",
    title: "幽林 · 个人主页",
    description: "幽林的个人主页，记录前端、Python、音乐与学习过程。"
  },
  hero: {
    eyebrow: "PERSONAL LOG / 2026",
    lead: "一个正在把想法做成页面、工具和声音的计算机专业大一学生。",
    detail: "我在学习 HTML、CSS、JavaScript 和 Python，也用 MIDI 与合成器记录自己的音乐。这里是我的作品、笔记，以及从“还不会”走向“能讲清楚”的过程。",
    avatar: "./assets/avatar-web.jpg",
    avatarAlt: "幽林的头像",
    currentLabel: "CURRENTLY",
    currentText: "把网页做得更清楚",
    noteText: "从零写下每一行",
    tags: ["HTML / CSS", "Python", "作曲与编曲"]
  },
  entries: [
    { number: "01", className: "entry-projects", title: "项目", text: "从 SynthV 插件到 Python 工具，记录每个小项目怎样从想法变成可运行的东西。", linkLabel: "进入项目区", href: "#projects" },
    { number: "02", className: "entry-music", title: "音乐", text: "这里放我写过、编过，或者还在反复修改的声音。慢一点，也没有关系。", linkLabel: "听一段作品", href: "#music" },
    { number: "03", className: "entry-notes", title: "笔记", text: "把踩过的坑写下来。下次再遇到相同的问题，可以少走一点弯路。", linkLabel: "翻开我的笔记", href: "#notes" }
  ],
  projects: {
    eyebrow: "SELECTED WORKS",
    title: "我的项目",
    intro: "每一个项目都不大，但都让我更懂一点“做出来”是什么感觉。",
    items: [
      {
        number: "00", featured: true, visualClass: "visual-astra-daily", visualText: "ASTRA Daily",
        status: "正式发布 · v0.3.1", statusClass: "status-building", tech: "Web / Android",
        title: "ASTRA Daily — 每日计划",
        description: "从经常忘记学校签到的小麻烦出发，借助 AI 开发的轻量每日任务工具。支持签到提醒、重要日期、完成反馈、自定义背景与日夜主题。由我负责需求设计和实际验收，让它真正服务于日常生活。",
        preview: { desktop: "./assets/astra-daily/v031-desktop-light.png", mobile: "./assets/astra-daily/v031-mobile-dark.png", mobileLight: "./assets/astra-daily/v031-mobile-light.png" },
        linkLabel: "查看项目介绍", link: "https://small-handsome001.github.io/astra-daily/preview.html?v=031-new",
        extraLinks: [
          { label: "在线体验", href: "https://small-handsome001.github.io/astra-daily/" },
          { label: "GitHub 源码", href: "https://github.com/small-handsome001/astra-daily" },
          { label: "下载 APK", href: "https://github.com/small-handsome001/astra-daily/releases/download/android-v0.3.1/astra-daily.apk" }
        ]
      },
      { number: "01", visualClass: "visual-talkify", visualText: "talkify", status: "进行中", statusClass: "status-alpha", tech: "Lua / Python", title: "Talkify — SynthV 说话腔插件", description: "把一句台词铺成有语气的音符，也可以把已有音符改造成更像说话的质感，为术力口歌曲里的对白增加一点表情。", linkLabel: "查看源码与说明", link: "https://github.com/small-handsome001/talkify" },
      { number: "02", visualClass: "visual-site", visualText: "</>", status: "持续更新", statusClass: "status-building", tech: "HTML / CSS / Git", title: "这个网站", description: "从零手写的个人站。用它理解浏览器、排版、Git 和 Pages，也把自己的学习轨迹留下来。", linkLabel: "查看项目仓库", link: "https://github.com/small-handsome001/mysite" },
      { number: "03", visualClass: "visual-rank", visualText: "20", status: "已完成", statusClass: "status-done", tech: "Python", title: "起点月票榜抓取", description: "抓取月票榜前 20 名，处理页面字体加密，把乱码重新还原成能读懂的数字。", linkLabel: "查看抓到的榜单", link: "https://small-handsome001.github.io/mysite/rank.html" },
      { number: "04", visualClass: "visual-midi", visualText: "MIDI", status: "已完成", statusClass: "status-done", tech: "Python / mido", title: "MIDI 批处理工具", description: "批量统计曲子时长、轨道数和音域，也可以批量移调。写它，是因为手改太蠢。", linkLabel: "了解音乐工具的由来", link: "#music" }
    ]
  },
  music: {
    eyebrow: "A SMALL SOUND CORNER",
    title: "音乐，是另一种笔记",
    description: "我会用 MIDI 编曲，也会在合成器里试着寻找适合一段情绪的声音。作品不一定成熟，但每一次保存都代表我确实走过了一小段路。",
    trackTitle: "《断らなかった》",
    trackMeta: "原创编曲 · 2:55",
    trackType: "MIDI",
    linkLabel: "打开音乐页面",
    link: "https://small-handsome001.github.io/mysite/music.html"
  },
  notes: {
    eyebrow: "FIELD NOTES",
    title: "最近写下的东西",
    intro: "不把踩坑藏起来，它们也是作品的一部分。",
    items: [
      { type: "技术笔记", title: "服务器说“接受你的钥匙”，然后拒绝了我", date: "2026.11", link: "https://small-handsome001.github.io/mysite/notes/ssh-key.html" },
      { type: "音乐记录", title: "断らなかった：一首歌从草稿到最终版", date: "2026.11", link: "https://small-handsome001.github.io/mysite/music.html" },
      { type: "实验记录", title: "夜无疆领跑月票：字体加密是怎么被拆开的", date: "2026.10", link: "https://small-handsome001.github.io/mysite/rank.html" }
    ]
  },
  about: {
    eyebrow: "ABOUT YORIN",
    title: "还在路上，先把每一步记下来。",
    description: "我没有实习经历，也没有一张很长的履历。现在拥有的，是一些能运行的小工具、几段声音，以及愿意继续学习的耐心。",
    panelTitle: "学习进度",
    panelMeta: "随时更新",
    skills: [
      { name: "Web 前端", detail: "HTML · CSS · JavaScript", progress: 72 },
      { name: "Python", detail: "小工具 · 爬虫 · 数据处理", progress: 66 },
      { name: "C++", detail: "准备开始", progress: 12 }
    ],
    footnote: "目标不是看起来什么都会，而是能把自己写过的东西讲清楚。",
    contacts: [
      { label: "GitHub", href: "https://github.com/small-handsome001" },
      { label: "返回旧站", href: "https://small-handsome001.github.io/mysite/" }
    ]
  },
  footer: { copyright: "幽林", note: "手写 HTML · 持续学习中" }
};
