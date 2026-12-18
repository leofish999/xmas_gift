import { useState } from 'react';
import { giverFor } from '../lib/draw.js';

// needGender：聯誼版，禮物盒顏色會依開獎的人的性別改變
export default function RevealPanel({ state, actions, targetLabel, needGender, text }) {
  const { people, pairs, seen } = state;
  const [who, setWho] = useState('');
  const [open, setOpen] = useState(false);
  const me = people.find((p) => p.id === who);
  const allDone = !!pairs && people.length > 0 && people.every((p) => seen[p.id]);
  // 是否展開「所有開獎結果」；展開時隱藏禮物盒。放在 App 的 state，切換分頁回來不會重置
  const showingAll = allDone && !!state.showAll;

  const clickGift = () => {
    if (!pairs || !me) return;
    const next = !open;
    setOpen(next);
    if (next) actions.markSeen(me.id);
  };

  return (
    <section>
      <div className="sec-h">
        <div>
          <h2>抽中的禮物</h2>
          <p>選擇名字，再點開禮物盒看抽中的禮物。</p>
        </div>
      </div>



      <div className="card">
        {pairs && (
          <NamePicker
            people={people}
            pairs={pairs}
            seen={seen}
            who={who}
            showAll={showingAll}
            onToggleAll={() => {
              actions.setShowAll(!showingAll);
              setOpen(false);
              setWho('');
            }}
            onPick={(id) => {
              setWho(id);
              setOpen(false);
            }}
          />
        )}

        {!showingAll && <div className="reveal">
          <button className={`gift ${open ? 'open' : ''}`} type="button" aria-label="打開禮物盒" onClick={clickGift}>
            <GiftBox colors={needGender && me?.gender === 'f' ? BOX_BLUE : BOX_RED} />
          </button>

          <div className="result">
          <Result
            pairs={pairs}
            me={me}
            open={open}
            people={people}
            targetLabel={targetLabel}
            goDraw={() => actions.setTab('draw')}
            hide={() => {
                setOpen(false);
                setWho('');
              }}
              text={text}
            />
          </div>
        </div>}
      </div>
    </section>
  );
}

// 選名字（下拉選單）+ 揭曉進度；全部開獎完會換成「已全部開獎」的樣子
function NamePicker({ people, pairs, seen, who, showAll, onToggleAll, onPick }) {
  const seenCount = people.filter((p) => seen[p.id]).length;
  const allDone = people.length > 0 && seenCount === people.length;
  return (
    <div className={`picker ${allDone ? 'done' : ''}`}>
      <div className="picker-h">
        {allDone ? <span>都開獎完了</span> : <label htmlFor="who">選擇要開獎的名字</label>}
        {allDone ? (
          <span className="picker-count">
            <span className="done-badge">✓ 已全部開獎</span>
          </span>
        ) : (
          <span className="picker-count">
            <b>{seenCount}</b> / {people.length} 人已開獎
            <span className="mini-bar" aria-hidden="true">
              <span style={{ width: `${people.length ? (seenCount / people.length) * 100 : 0}%` }} />
            </span>
          </span>
        )}
      </div>
      {/* 全部開獎完就不再顯示選單，改成可以展開全部結果 */}
      {allDone ? (
        <>
          {showAll || <button className="pri" type="button" aria-expanded={showAll} aria-controls="all-results" onClick={onToggleAll}>
            顯示所有開獎結果
          </button>}
          {showAll && <AllResults people={people} pairs={pairs} />}
        </>
      ) : (
        <select id="who" className="picker-select" value={who} onChange={(e) => onPick(e.target.value)}>
          <option value="">請選擇名字</option>
          {people.map((p) => (
            <option key={p.id} value={p.id}>
              {p.name}
              {seen[p.id] ? '（已開獎）' : ''}
            </option>
          ))}
        </select>
      )}
    </div>
  );
}

// 全部開獎結果：每個人抽中誰準備的什麼禮物
function AllResults({ people, pairs }) {
  return (
    <ul id="all-results" className="all-results">
      {people.map((p) => {
        const from = giverFor(pairs, people, p.id);
        return (
          <li key={p.id}>
            <b>{from?.name}</b>
            <span className="arrow" aria-label="抽中">送禮物給</span>
            <span className="gift-name">{p.name}</span>
            <span className="from">{from.gift?'禮物為'+from.gift : '聖誕快樂'}</span>
          </li>
        );
      })}
    </ul>
  );
}

function Result({ pairs, me, open, people, targetLabel, goDraw, hide,text }) {
  if (!pairs)
    return (
      <>
        <h3>還沒抽籤喔</h3>
        <p className="note">請主辦人先到「抽籤」完成配對。</p>
        <button className="sec" type="button" onClick={goDraw}>
          前往抽籤
        </button>
      </>
    );
  if (!me)
    return (
      <>
        <h3>先選要開獎的名字</h3>
        <p className="note">在上方選單選好名字，再點禮物盒。</p>
      </>
    );
  if (!open)
    return (
      <>
        <h3>{me.name}，準備好了嗎？</h3>
        <p className="note">準備好就可以點禮物盒。</p>
      </>
    );

  const from = giverFor(pairs, people, me.id);

  return (
    <>
      <p style={{ margin: '0 0 10px' }}>{me.name}，你抽中的禮物是</p>
      <div className="to">{from?.gift || from.name+'的神秘禮物'}</div>
      <div className="wishbox">
        由 <b>{from?.name}</b> 準備
      </div>
      <div className="rules">
        <span>{targetLabel}</span>
      </div>
      <p className="note" style={{ marginTop: 12 }}>
        {text.reveal?text.reveal:'禮物請包裝好，卡片寫上祝福但不要署名！'}
      </p>
      <button className="pri" type="button" style={{ marginTop: 14 }} onClick={hide}>
        換下一位
      </button>
    </>
  );
}

// 禮物盒顏色：[盒身, 盒蓋]。聯誼版女生開獎是藍色（男生送的），男生開獎是紅色（女生送的）
const BOX_RED = ['#c8102e', '#a50d26'];
const BOX_BLUE = ['#2563c9', '#1c4c9e'];

function GiftBox({ colors = BOX_RED }) {
  const [body, lid] = colors;
  return (
    <svg viewBox="0 0 200 200">
      <rect x="30" y="90" width="140" height="100" rx="6" fill={body} />
      <rect x="92" y="90" width="16" height="100" fill="#e9b949" />
      <g className="lid">
        <rect x="22" y="66" width="156" height="30" rx="6" fill={lid} />
        <rect x="92" y="66" width="16" height="30" fill="#e9b949" />
        <path d="M100 66 C70 30 50 50 70 62 Z M100 66 C130 30 150 50 130 62 Z" fill="#e9b949" />
      </g>
    </svg>
  );
}
