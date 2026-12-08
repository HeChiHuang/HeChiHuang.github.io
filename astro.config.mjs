import { defineConfig } from 'astro/config';

// HeChiHuang.github.io 是「用户站点」仓库，直接占用根路径 /，所以这里不设置 base。
// 只有「项目站点」（形如 /仓库名/）才需要 base，不要照搬那种写法。
export default defineConfig({
  site: 'https://hechihuang.github.io',
  build: {
    // 输出 <slug>/index.html，地址栏里就是干净的 /hello-world/
    format: 'directory',
  },
});
