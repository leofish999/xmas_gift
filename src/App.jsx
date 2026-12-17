import { useEffect, useRef, useState, useCallback } from 'react';
import Hero from './components/Hero.jsx';
import Tabs from './components/Tabs.jsx';
import GiftWall from './components/GiftWall.jsx';
import DrawPanel from './components/DrawPanel.jsx';
import RevealPanel from './components/RevealPanel.jsx';
import Toast from './components/Toast.jsx';
import { loadState, saveState, uid } from './lib/storage.js';
import { drawPairs } from './lib/draw.js';

const TABS = [
  ['people', '1 禮物牆'],
  ['draw', '2 抽籤'],
  ['reveal', '3 我抽中的禮物'],
];

export default function App() {
  const [state, setState] = useState(() => {
    const s = loadState();
    if (!TABS.some(([k]) => k === s.tab)) s.tab = 'people';
    return s;
  });
  const [toast, setToast] = useState('');
  const undoRef = useRef(null);
  const warned = useRef(false);

  // 存檔
  useEffect(() => {
    const ok = saveState(state);
    if (!ok && !warned.current) {
      warned.current = true;
      setToast('照片太多，這台裝置存不下了，重新整理後可能遺失');
    }
    if (ok) warned.current = false;
  }, [state]);

  const notify = useCallback((msg) => setToast(msg), []);

  // 名單變動時，舊的抽籤結果作廢
  const updatePeople = useCallback(
    (fn) =>
      setState((s) => {
        const people = fn(s.people);
        if (s.pairs) setTimeout(() => notify('名單有變動，抽籤結果已清除'));
        return { ...s, people, pairs: null, seen: {}, sample: false };
      }),
    [notify]
  );

  const actions = {
    setTab: (tab) => setState((s) => ({ ...s, tab })),

    addPerson: ({ name, gift, place, photo }) => {
      updatePeople((ps) => [...ps, { id: uid(), name, gift, place, photo }]);
      notify(`${name} 已加入，照片已鎖定`);
    },



    // 照片加入後不能改，只開放修改禮物名稱
    setGift: (id, gift) =>
      setState((s) => ({ ...s, sample: false, people: s.people.map((p) => (p.id === id ? { ...p, gift } : p)) })),

    // 改送禮地點不影響抽籤結果
    setPlace: (id, place) =>
      setState((s) => ({ ...s, sample: false, people: s.people.map((p) => (p.id === id ? { ...p, place } : p)) })),

    draw: () => {
      const pairs = drawPairs(state.people);
      if (!pairs) return false;
      setState((s) => ({ ...s, pairs, seen: {} }));
      notify('🎁 抽籤完成');
      return true;
    },

    resetDraw: () => setState((s) => ({ ...s, pairs: null, seen: {} })),

    markSeen: (id) => setState((s) => ({ ...s, seen: { ...s.seen, [id]: true } })),
  };

  // Ctrl+Z 復原刪除
  useEffect(() => {
    const onKey = (e) => {
      const typing = /INPUT|TEXTAREA|SELECT/.test(document.activeElement?.tagName);
      if ((e.ctrlKey || e.metaKey) && e.key === 'z' && undoRef.current && !typing) {
        const u = undoRef.current;
        undoRef.current = null;
        updatePeople((ps) => (u.type === 'one' ? [...ps, u.person] : u.people));
        notify('已復原');
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [updatePeople, notify]);

  return (
    <>
      <Hero />
      <Tabs tabs={TABS} current={state.tab} onChange={actions.setTab} />
      <main className="wrap">
        {state.tab === 'people' && <GiftWall state={state} actions={actions} notify={notify} />}
        {state.tab === 'draw' && <DrawPanel state={state} actions={actions} />}
        {state.tab === 'reveal' && <RevealPanel state={state} actions={actions} />}
      </main>
      <footer>
        <div className="wrap">
          <span>
            {state.people.length} 份禮物・{state.pairs ? '已抽籤' : '尚未抽籤'}
          </span>
          <span></span>
        </div>
      </footer>
      <Toast message={toast} onDone={() => setToast('')} />
    </>
  );
}
