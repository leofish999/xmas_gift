import { useEffect, useRef, useState, useCallback } from 'react';
import Hero from './components/Hero.jsx';
import Tabs from './components/Tabs.jsx';
import GiftWall from './components/GiftWall.jsx';
import DrawPanel from './components/DrawPanel.jsx';
import RevealPanel from './components/RevealPanel.jsx';
import Toast from './components/Toast.jsx';
import { loadState, saveState, uid } from './lib/storage.js';
import { drawPairs } from './lib/draw.js';
import { loadTarget, saveTarget, formatTargetDate } from './lib/target.js';
import { BASE } from './lib/routes.js';
import { textFor } from './versionText.jsx';

const TABS = [
  ['people', '1 禮物牆'],
  ['draw', '2 抽籤'],
  ['reveal', '3 開獎'],
];

// version：目前是哪個版本（Root.jsx 的 PAGES path），用來切換頁首文字
export default function App({ version }) {
  const text = textFor(version);
  // 聯誼版每個人都一定要選性別
  const needGender = version === 'date';
  const [state, setState] = useState(() => {
    // 每個版本讀自己的名單，不跟其他版本共用
    const s = loadState(version);
    if (!TABS.some(([k]) => k === s.tab)) s.tab = 'people';
    return s;
  });
  const [toast, setToast] = useState('');
  // 開獎時間：頁首選、開獎頁顯示，兩邊共用同一個值
  const [target, setTarget] = useState(loadTarget);
  const changeTarget = (v) => {
    setTarget(v);
    saveTarget(v);
  };
  const undoRef = useRef(null);
  const warned = useRef(false);

  // 存檔
  useEffect(() => {
    const ok = saveState(state, version);
    if (!ok && !warned.current) {
      warned.current = true;
      setToast('這台裝置存不下了，重新整理後可能遺失');
    }
    if (ok) warned.current = false;
  }, [state, version]);

  const notify = useCallback((msg) => setToast(msg), []);

  // 名單變動時，舊的抽籤結果作廢
  const updatePeople = useCallback(
    (fn) =>
      setState((s) => {
        const people = fn(s.people);
        if (s.pairs) setTimeout(() => notify('名單有變動，抽籤結果已清除'));
        return { ...s, people, pairs: null, seen: {}, showAll: false };
      }),
    [notify]
  );

  const actions = {
    setTab: (tab) => setState((s) => ({ ...s, tab })),

    addPerson: ({ name, gift, gender }) => {
      updatePeople((ps) => [...ps, { id: uid(), name, gift, ...(gender && { gender }) }]);
      notify(`${name} 已加入`);
    },

    removePerson: (id) => {
      const person = state.people.find((p) => p.id === id);
      if (!person) return;
      undoRef.current = { type: 'one', person };
      updatePeople((ps) => ps.filter((p) => p.id !== id));
      notify(`已移除 ${person.name}，可按 Ctrl+Z 復原`);
    },

    clearAll: () => {
      if (state.people.length === 0) return;
      undoRef.current = { type: 'all', people: state.people };
      updatePeople(() => []);
      notify('已清除全部，可按 Ctrl+Z 復原');
    },

    // 聯誼版：補填或修改性別。性別會影響異性配對，所以跟改名單一樣會清掉抽籤結果
    setGender: (id, gender) => updatePeople((ps) => ps.map((p) => (p.id === id ? { ...p, gender } : p))),

    // 改禮物名稱不影響抽籤結果
    setGift: (id, gift) =>
      setState((s) => ({ ...s, people: s.people.map((p) => (p.id === id ? { ...p, gift } : p)) })),

    draw: () => {
      const pairs = drawPairs(state.people, { opposite: needGender });
      if (!pairs) return false;
      setState((s) => ({ ...s, pairs, seen: {}, showAll: false }));
      notify('🎁 抽籤完成');
      return true;
    },

    resetDraw: () => setState((s) => ({ ...s, pairs: null, seen: {}, showAll: false })),

    markSeen: (id) => setState((s) => ({ ...s, seen: { ...s.seen, [id]: true } })),

    // 開獎頁「顯示所有開獎結果」的展開狀態；存在 state 裡，切換分頁回來還在
    setShowAll: (showAll) => setState((s) => ({ ...s, showAll })),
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
      <Hero value={target} onChange={changeTarget} text={text} />
      <Tabs tabs={TABS} current={state.tab} onChange={actions.setTab} />
      <main className="wrap">
        {state.tab === 'people' && <GiftWall state={state} actions={actions} notify={notify} needGender={needGender} />}
        {state.tab === 'draw' && <DrawPanel state={state} actions={actions} needGender={needGender} title={text.drawTitle} />}
        {state.tab === 'reveal' && <RevealPanel state={state} actions={actions} targetLabel={formatTargetDate(target)} needGender={needGender} text={text} />}
      </main>
      <footer>
        <div className="wrap">
          <span>
            {state.people.length} 份禮物・{state.pairs ? '已抽籤' : '尚未抽籤'}
          </span>
          <a className="home-link" href={BASE}>← 回首頁</a>
        </div>
      </footer>
      <Toast message={toast} onDone={() => setToast('')} />
    </>
  );
}
