import { Inter, Manrope, Noto_Sans_SC } from 'next/font/google';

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
const notoSansSC = Noto_Sans_SC({
  subsets: ['latin'],
  variable: '--font-chinese',
  preload: false,
  fallback: ['PingFang SC', 'Microsoft YaHei', 'sans-serif'],
});

export const fontVariables = `${manrope.variable} ${inter.variable} ${notoSansSC.variable}`;
