// @ts-check
import { defineConfig } from 'astro/config';

/**
 * GitHub Pages 配置 —— 部署前只需要改这里。
 *
 * 情况 1：仓库名是「你的 GitHub 用户名.github.io」
 *   site: 'https://你的GitHub用户名.github.io'
 *   base: '/'
 *
 * 情况 2：仓库名是普通名字，例如 personal-homepage
 *   site: 'https://你的GitHub用户名.github.io'
 *   base: '/personal-homepage'
 *
 * 注意：base 要和仓库名一致（区分你自己起的仓库名），否则页面会没有样式。
 */
export default defineConfig({
  site: 'https://zlnm2008.github.io',
  base: '/',
});
