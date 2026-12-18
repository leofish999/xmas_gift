import { useEffect, useState } from 'react';
import Home from './pages/Home.jsx';
import App from './App.jsx';
import { BASE } from './lib/routes.js';

// 首頁上的三個入口。目前三個都先指向原本的交換禮物頁，之後可以各自換成不同頁面
export const PAGES = [
  { path: 'xmas', title: '一般版', desc: '一般的交換禮物頁', Component: App },
  { path: 'special', title: '特別版', desc: '也可能交換垃圾?', Component: App },
  { path: 'date', title: '聯誼版', desc: '禮物一定是跟異性配對', Component: App },
];


// 取出 #/xmas/ 後面的部分；不在 xmas/ 底下就回傳 null
const readPath = () => {
  const m = window.location.hash.match(/^#\/xmas\/?(.*)$/);
  return m ? m[1].replace(/\/$/, '') : null;
};

export default function Root() {
  const [path, setPath] = useState(readPath);

  useEffect(() => {
    const onHash = () => {
      setPath(readPath());
      window.scrollTo(0, 0);
    };
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  const page = PAGES.find((p) => p.path === path);

  // 網址不在 xmas/ 底下，或是找不到的頁面，一律換成首頁網址（replace 不會多一筆上一頁紀錄）
  const valid = path === '' || !!page;
  useEffect(() => {
    if (!valid) window.location.replace(BASE);
  }, [valid]);

  if (!page) return <Home pages={PAGES} />;
  // key 讓切換版本時整頁重新載入，不會殘留上一頁的狀態
  return <page.Component key={page.path} version={page.path} />;
}
