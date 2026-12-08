// 构建收尾：处理两个 GitHub Pages 特有的坑。
// 1. gh-pages 分支发布时，GitHub 会用 Jekyll 预处理一遍，而 Jekyll 会忽略下划线开头的目录，
//    Astro 的静态资源正好在 _astro/ 里，不加 .nojekyll 就会全站样式 404。
// 2. Astro 默认把 404 页输出成 404/index.html，但 GitHub Pages 只认根目录的 404.html。
import { writeFileSync, existsSync, copyFileSync } from 'node:fs';
import { join } from 'node:path';

const dist = join(process.cwd(), 'dist');

if (!existsSync(dist)) {
  console.error('构建目录不存在：' + dist);
  process.exit(1);
}

// 1. .nojekyll
writeFileSync(join(dist, '.nojekyll'), '');
console.log('已生成 dist/.nojekyll');

// 2. 404 页
const nested = join(dist, '404', 'index.html');
const flat = join(dist, '404.html');
if (existsSync(nested)) {
  copyFileSync(nested, flat);
  console.log('已生成 dist/404.html（从 404/index.html 复制）');
} else if (existsSync(flat)) {
  console.log('dist/404.html 已存在，跳过');
} else {
  console.warn('警告：没有找到 404 页面');
}
