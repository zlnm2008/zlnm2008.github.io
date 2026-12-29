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
  name: '王雨杰',
  nameEn: 'CHILEAN LEMON',
  school: '苏州大学',
  major: '轨道交通学院 · 智慧交通',
  grade: '大一',
  status: '开放交流',
  tagline: '你可能会想问：我是谁、我在学什么、我想做什么？',
  description: '苏州大学轨道交通学院智慧交通专业大一学生王雨杰的个人主页：关于我、项目作品、学习轨迹、联系方式与留言板。',

  /* ---------- 联系方式 ---------- */
  email: '1524644324@qq.com',
  contactNote: '看到消息后会尽快回复。',
  socials: [
    { label: 'GitHub', value: 'github.com/zlnm2008', href: 'https://github.com/zlnm2008' },
    { label: '微信', value: 'hq1524644324', copy: true },
    { label: 'QQ', value: '1524644324', copy: true },
  ] satisfies SocialLink[],

  /* ---------- 关于我 ---------- */
  about: {
    lead: '你好！我是「王雨杰」，一个热爱学习、组织和实践的学生。这里是我的个人主页，你可以大致地从这里了解我！',
    paragraphs: [
      '我来自江苏省江阴市，现居苏州，正在苏州大学就读智慧交通专业。不管你从哪里发现我，你都可以在这里看到我的理念、经历和自己做的项目。望愉快！',
      '我相信二十一世纪30年代会成为我们的舞台。前提是，我们有信念、有组织、有能力。无论你只是想要一次大正风格的文学下午茶，一次剧本杀，还是一次长期的合作项目，都很欢迎随时联系我！',
    ],
    facts: [
      { label: '现在', value: '完成本科学业中，保持阅读/思考/交流。' },
      { label: '喜欢', value: '看书、跑团、Vibe Code!' },
      { label: '目标', value: '把上面的都做好……' },
    ] satisfies Fact[],
  },

  /* ---------- 项目与作品 ---------- */
  projects: [
    {
      no: '01',
      title: 'Atlas 自学辅助系统',
      description: '一款通过 Vibe Code 开发的自学系统，旨在为一些冷门领域的探索开辟路径，也能加快学习的速度。',
      tags: ['Vibe Code', 'Agent', 'JavaScript'],
      year: '2026',
      link: '',
    },
    {
      no: '02',
      title: '个人主页（本站）',
      description: '用 Astro 搭建的瑞士风格个人主页，记录项目、学习轨迹和联系方式，部署在 GitHub Pages。',
      tags: ['Astro', 'CSS', 'GitHub Pages'],
      year: '2026',
      link: '',
    },
    {
      no: '03',
      title: '未完待续',
      description: '下一个想做的项目还在路上，这里先留一个位置。',
      tags: [],
      year: '2027',
      link: '',
      sample: true,
    },
  ] satisfies Project[],

  /* ---------- 学习轨迹 ---------- */
  timeline: [
    { date: '2020.09', title: '江阴市初级中学', description: '一座暗红色调的初中，平淡的上学生活' },
    { date: '2023.09', title: '江苏省江阴市第一中学', description: '人生中最重要的三年和“认识论断裂”' },
    { date: '2026.09', title: '苏州大学', description: '现在我在的地方哦！' },
    { date: '2026.12', title: '搭建个人主页', description: '用 Astro 做了这个站点，一边做一边学布局、配色和排版。' },
  ] satisfies TimelineItem[],

  /* ---------- 技能清单 ---------- */
  skills: [
    { label: '正在学习', items: ['文学', '历史', '社会科学', '哲学', '政治经济学', '教育理论', '智慧交通'] },
    { label: '常用工具', items: ['VS Code', 'GitHub', 'Codex'] },
    { label: '想学', items: ['中世纪哲学', '后端基础', '德语'] },
  ] satisfies SkillGroup[],

  /* ---------- 留言板（Giscus） ---------- */
  // 暂无配置时，页面会显示接入说明；按 README 完成三步后填入即可。
  giscus: {
    repo: '', // 例如 'your-username/personal-homepage'
    repoId: '', // giscus.app 生成的仓库 ID
    category: 'Announcements',
    categoryId: '', // giscus.app 生成的分类 ID
  },

  /* ---------- 友链 ---------- */
  friends: [
    { name: '苏州大学', url: 'https://www.suda.edu.cn/', note: '我的学校' },
    { name: 'MDN Web Docs', url: 'https://developer.mozilla.org/zh-CN/', note: '最可靠的前端文档' },
    { name: 'Astro 文档', url: 'https://docs.astro.build/zh-cn/', note: '本站使用的框架' },
    { name: 'GitHub', url: 'https://github.com/', note: '代码与作品存放处' },
  ] satisfies FriendLink[],
};

export type Site = typeof site;
