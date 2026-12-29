// ============================================================
//  站点内容配置
//  ------------------------------------------------------------
//  想改名字、邮箱、项目、学习轨迹、友链……基本都在这个文件里。
//  标了「示例」的内容都是占位，记得替换成你自己的信息后再发布。
// ============================================================

export interface Project {
  no: string;
  title: string;
  description: string;
  tags: string[];
  year: string;
  /** 项目链接；留空字符串则不显示链接 */
  link?: string;
  /** 占位示例：设为 true 会在卡片上显示「示例」标签，替换成真实项目后删掉这行 */
  sample?: boolean;
}

export interface TimelineItem {
  date: string;
  title: string;
  description: string;
}

export interface SkillGroup {
  label: string;
  items: string[];
}

export interface SocialLink {
  label: string;
  value: string;
  /** 有链接就填完整地址；微信号、QQ 号这类不填 */
  href?: string;
  /** 没有链接、但希望访客一键复制时设为 true */
  copy?: boolean;
}

export interface FriendLink {
  name: string;
  url: string;
  note: string;
}

export interface Fact {
  label: string;
  value: string;
}

export const site = {
  /* ---------- 基本信息 ---------- */
  name: '你的名字',
  nameEn: 'YOUR NAME',
  school: '苏州大学',
  major: '你的学院 · 你的专业',
  grade: '大一',
  status: '开放交流',
  tagline: '用作品讲清楚：我是谁、我在学什么、我想做什么。',
  description: '苏州大学大一学生的个人主页：关于我、项目作品、学习轨迹、联系方式与留言板。',

  /* ---------- 联系方式 ---------- */
  email: 'you@example.com',
  contactNote: '看到消息后会尽快回复。',
  socials: [
    { label: 'GitHub', value: 'github.com/your-username', href: 'https://github.com/your-username' },
    { label: '知乎', value: 'zhihu.com/people/your-id', href: 'https://www.zhihu.com/people/your-id' },
    { label: '微信', value: 'your-wechat-id', copy: true },
    { label: 'QQ', value: '123456789', copy: true },
  ] satisfies SocialLink[],

  /* ---------- 关于我（示例文案，请按自己的经历修改） ---------- */
  about: {
    lead: '你好，我是「你的名字」，苏州大学大一学生。我正在学着把想法做成看得见的东西——从一行代码、一个页面开始。',
    paragraphs: [
      '现在的我，还在打基础的阶段：在课堂上认真学，在课后自己摸索。这个主页会持续更新，记录我正在学的东西、做出来的小作品，以及踩过的坑。',
      '我相信把复杂的事情讲清楚是一种能力，也希望自己做出的东西既好用、又好看。如果你对我的项目感兴趣，或者想一起学习、做点有意思的事，欢迎随时联系我。',
    ],
    facts: [
      { label: '现在', value: '系统学习 HTML / CSS / JavaScript，每天写一点代码。' },
      { label: '喜欢', value: '把复杂的东西讲清楚，以及有秩序、耐看的设计。' },
      { label: '目标', value: '大一把基础打牢，做出三个拿得出手的作品。' },
    ] satisfies Fact[],
  },

  /* ---------- 项目与作品（示例，请替换） ---------- */
  projects: [
    {
      no: '01',
      title: '课程笔记整理站',
      description: '把零散的课程笔记整理成一个能搜索、能按周查看的静态网页，方便考前复习。',
      tags: ['HTML', 'CSS', 'JavaScript'],
      year: '2026',
      link: '',
      sample: true,
    },
    {
      no: '02',
      title: '数据结构可视化练习',
      description: '用原生 JavaScript 把栈、队列等基础数据结构做成可以点着玩的演示，边写边理解。',
      tags: ['JavaScript', 'Canvas'],
      year: '2026',
      link: '',
      sample: true,
    },
    {
      no: '03',
      title: '个人主页（本站）',
      description: '用 Astro 搭建的瑞士风格个人主页，记录项目、学习轨迹和联系方式，部署在 GitHub Pages。',
      tags: ['Astro', 'CSS', 'GitHub Pages'],
      year: '2026',
      link: '',
    },
  ] satisfies Project[],

  /* ---------- 学习轨迹（示例，请替换成你的真实经历） ---------- */
  timeline: [
    { date: '2026.09', title: '进入苏州大学', description: '开始大一生活，重新思考自己想把时间花在哪里。' },
    { date: '2026.10', title: '写下第一行代码', description: '从 HTML / CSS 入门，做出第一个能在浏览器里打开的页面。' },
    { date: '2026.11', title: '搭建个人主页', description: '用 Astro 做了这个站点，一边做一边学布局、配色和排版。' },
    { date: '现在', title: '持续更新中', description: '每周学一点、做一点，把过程记下来。' },
  ] satisfies TimelineItem[],

  /* ---------- 技能清单（示例，请按实际情况修改） ---------- */
  skills: [
    { label: '正在学习', items: ['HTML', 'CSS', 'JavaScript', 'Git', 'Astro'] },
    { label: '常用工具', items: ['VS Code', 'GitHub', '浏览器开发者工具'] },
    { label: '想学', items: ['TypeScript', 'React', '后端基础'] },
  ] satisfies SkillGroup[],

  /* ---------- 留言板（Giscus） ---------- */
  // 暂无配置时，页面会显示接入说明；按 README 完成三步后填入即可。
  giscus: {
    repo: '', // 例如 'your-username/personal-homepage'
    repoId: '', // giscus.app 生成的仓库 ID
    category: 'Announcements',
    categoryId: '', // giscus.app 生成的分类 ID
  },

  /* ---------- 友链（示例，可换成你朋友们的站点） ---------- */
  friends: [
    { name: '苏州大学', url: 'https://www.suda.edu.cn/', note: '我的学校' },
    { name: 'MDN Web Docs', url: 'https://developer.mozilla.org/zh-CN/', note: '最可靠的前端文档' },
    { name: 'Astro 文档', url: 'https://docs.astro.build/zh-cn/', note: '本站使用的框架' },
    { name: 'GitHub', url: 'https://github.com/', note: '代码与作品存放处' },
  ] satisfies FriendLink[],
};

export type Site = typeof site;
