import localFont from 'next/font/local';
const notoSansSC = localFont({
  src: '../assets/fonts/noto-sans-sc-cn.woff2',
  weight: '100 900',
  variable: '--font-chinese',
  preload: false,
  fallback: ['PingFang SC', 'Microsoft YaHei', 'sans-serif'],
});

export const fontVariables = notoSansSC.variable;
