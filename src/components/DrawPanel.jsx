import { useState } from 'react';

export default function DrawPanel({ state, actions }) {
  const { people, pairs, seen } = state;
  const [msg, setMsg] = useState('');
  const [showAll, setShowAll] = useState(false);

  const names = people.map((p) => p.name.trim());
  const dup = names.some((x, i) => names.indexOf(x) !== i);
  const noPhoto = people.filter((p) => !p.photo).length;

  // [狀態, 文字]：ok / warn / bad
  const checks = [
    [people.length >= 3 ? 'ok' : 'bad', `參加人數 ${people.length} 人（需 3 人以上）`],
    [dup ? 'bad' : 'ok', dup ? '有重複的名字，請改成不同的稱呼' : '名字沒有重複'],
    [noPhoto ? 'warn' : 'ok', noPhoto ? `${noPhoto} 份禮物沒有照片（不影響抽籤）` : '每份禮物都有照片了'],
    ['ok', '預算 NT$500'],
  ];
  const canDraw = !pairs && !checks.some(([s]) => s === 'bad');
  const seenCount = pairs ? people.filter((p) => seen[p.id]).length : 0;
  const byId = (id) => people.find((p) => p.id === id);

  const doDraw = () => {
    if (actions.draw()) {
      setMsg('抽籤完成！結果已保密，大家可以去看自己抽中的禮物了。');
      setShowAll(false);
    } else {
      setMsg('「不要抽到」的限制太多，找不到可行的配對，請放寬一些。');
    }
  };

  return (
    <section>
      <div className="sec-h">
        <div>
          <h2>抽籤</h2>
          <p>每人帶一份、抽一份，不會抽到自己的禮物，也會避開指定對象帶來的禮物。</p>
        </div>
      </div>

      <div className="drawbox">
        <div className="card">
          <h3>抽籤前檢查</h3>
          <ul className="check">
            {checks.map(([s, t]) => (
              <li key={t}>
                <i className={s}>{s === 'ok' ? '✓' : s === 'warn' ? '!' : '×'}</i>
                <span>{t}</span>
              </li>
            ))}
          </ul>
          <button className="pri big" type="button" disabled={!canDraw} onClick={doDraw}>
            {pairs ? '已完成抽籤 ✓' : '開始抽籤'}
          </button>
          {msg && <p className="note" style={{ marginTop: 10 }}>{msg}</p>}
        </div>

        <div className="card">
          <h3>揭曉進度</h3>
          <p className="note" style={{ margin: '4px 0 0' }}>
            抽完後請大家到「我抽中的禮物」點開自己的禮物盒。
          </p>
          <div className="progress">
            <div style={{ width: pairs && people.length ? `${(seenCount / people.length) * 100}%` : 0 }} />
          </div>
          <p style={{ margin: 0, fontWeight: 700 }}>{pairs ? `${seenCount} / ${people.length} 人已查看` : '尚未抽籤'}</p>

          {pairs && (
            <>
              <div className="seen">
                {people.map((p) => (
                  <span key={p.id} className={seen[p.id] ? 'y' : ''}>
                    {p.name}
                  </span>
                ))}
              </div>
              <div className="row">
                <button
                  className="ghost"
                  type="button"
                  onClick={() => {
                    actions.resetDraw();
                    setMsg('');
                    setShowAll(false);
                  }}
                >
                  重新抽籤
                </button>
                <button className="ghost" type="button" onClick={() => setShowAll((v) => !v)}>
                  主辦人檢視全部配對
                </button>
              </div>
              {showAll && (
                <div className="wishbox" style={{ marginTop: 14 }}>
                  {people.map((p) => (
                    <div key={p.id}>
                      {p.name} 的「{p.gift || '禮物'}」→ <b>{byId(pairs[p.id])?.name}</b>
                    </div>
                  ))}
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </section>
  );
}
