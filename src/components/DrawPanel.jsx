import { useState } from 'react';
import ConfirmDialog from './ConfirmDialog.jsx';
import { genderCount } from '../lib/draw.js';

// needGender：聯誼版，每個人都選了性別才能抽籤
// title：這個版本抽籤頁的標題（versionText.jsx 的 drawTitle），沒設定就用「抽籤」
export default function DrawPanel({ state, actions, needGender, title = '抽籤' }) {
  const { people, pairs, seen } = state;
  const [msg, setMsg] = useState('');
  const [confirmReset, setConfirmReset] = useState(false);

  const reset = () => {
    actions.resetDraw();
    setMsg('');
    setConfirmReset(false);
  };

  const names = people.map((p) => p.name.trim());
  const dup = names.some((x, i) => names.indexOf(x) !== i);

  // [狀態, 文字]：ok / warn / bad
  const checks = [
    [people.length >= 3 ? 'ok' : 'bad', `參加人數 ${people.length} 人（需 3 人以上）`],
    [dup ? 'bad' : 'ok', dup ? '有重複的名字，請改成不同的稱呼' : '名字沒有重複']
  ];
  if (needGender) {
    const noGender = people.filter((p) => !p.gender).length;
    checks.push([noGender ? 'bad' : 'ok', noGender ? `還有 ${noGender} 人沒選性別，請到禮物牆補選` : '每個人都選了性別']);
    // 禮物一定送給異性，所以男女要一樣多
    const { men, women, ok } = genderCount(people);
    checks.push([ok ? 'ok' : 'bad', `男生 ${men} 人、女生 ${women} 人${ok ? '，人數相同' : '（異性配對需要男女人數一樣多）'}`]);
  }
  const canDraw = !pairs && !checks.some(([s]) => s === 'bad');
  const seenCount = pairs ? people.filter((p) => seen[p.id]).length : 0;

  const doDraw = () => {
    if (actions.draw()) {
      setMsg('抽籤完成！結果已保密，大家可以去看自己抽中的禮物了。');
    } else {
      setMsg('「不要抽到」的限制太多，找不到可行的配對，請放寬一些。');
    }
  };

  return (
    <section>
      <div className="sec-h">
        <div>
          <h2>{title}</h2>
          <p>
            每人帶一份、抽一份，不會抽到自己的禮物，也會避開指定對象帶來的禮物。
            {needGender && '聯誼版一定會抽到異性帶來的禮物。'}
          </p>
        </div>
      </div>

      <div className="card">
          <h3>{pairs ?"抽籤完成":"抽籤前檢查"}</h3>
          <ul className="check">
            {checks.map(([s, t]) => (
              <li key={t}>
                <i className={s}>{s === 'ok' ? '✓' : s === 'warn' ? '!' : '×'}</i>
                <span>{t}</span>
              </li>
            ))}
          </ul>
          {pairs ? (
            <div className="btn-pair">
              <button className="pri big" type="button" onClick={() => actions.setTab('reveal')}>
                前往開獎
              </button>
              <button className="ghost big" type="button" onClick={() => setConfirmReset(true)}>
                重新抽籤
              </button>
            </div>
          ) : (
            <button className="pri big" type="button" disabled={!canDraw} onClick={doDraw}>
              開始抽籤
            </button>
          )}
          {msg && <p className="note" style={{ marginTop: 10 }}>{msg}</p>}
      </div>

      <ConfirmDialog
        open={confirmReset}
        title="確定要重新抽籤嗎？"
        confirmText="重新抽籤"
        onCancel={() => setConfirmReset(false)}
        onConfirm={reset}
      >
        目前的抽籤結果會被清除，需要再按一次「開始抽籤」。
        {seenCount > 0 && <b>已經有 {seenCount} 人看過自己抽中的禮物，重抽後他們看到的結果就不算數了。</b>}
      </ConfirmDialog>
    </section>
  );
}
