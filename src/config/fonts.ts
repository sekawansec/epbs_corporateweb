import localFont from 'next/font/local';
import { Inter, Manrope } from 'next/font/google';

const manrope = Manrope({
  subsets: ['latin'],
  variable: '--font-manrope',
  fallback: ['Avenir Next', 'Segoe UI', 'Arial', 'sans-serif'],
});
const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  fallback: ['Segoe UI', 'Arial', 'sans-serif'],
});
const notoSansSC = localFont({
  src: '../assets/fonts/noto-sans-sc-cn.woff2',
  weight: '100 900',
  variable: '--font-chinese',
  preload: false,
  fallback: ['PingFang SC', 'Microsoft YaHei', 'sans-serif'],
});

export const fontVariables = `${manrope.variable} ${inter.variable} ${notoSansSC.variable}`;
