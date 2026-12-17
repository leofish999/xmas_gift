import { useState } from 'react';
import { giverFor } from '../lib/draw.js';
import { isSafeImage } from '../lib/image.js';

export default function RevealPanel({ state, actions }) {
  const { people, pairs, seen } = state;
  const [who, setWho] = useState('');
  const [open, setOpen] = useState(false);
  const me = people.find((p) => p.id === who);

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
          <h2>我抽中的禮物</h2>
          <p>選自己的名字，點開禮物盒看你抽中的禮物。看完請記得按「隱藏」再把裝置交給下一位。</p>
        </div>
      </div>

      <div className="card reveal">
        <div>
          <label htmlFor="who">我是…</label>
          <select
            id="who"
            value={who}
            onChange={(e) => {
              setWho(e.target.value);
              setOpen(false);
            }}
          >
            <option value="">請選擇你的名字</option>
            {people.map((p) => (
              <option key={p.id} value={p.id}>
                {p.name}
                {pairs && seen[p.id] ? '（已看過）' : ''}
              </option>
            ))}
          </select>
          <button className={`gift ${open ? 'open' : ''}`} type="button" aria-label="打開禮物盒" onClick={clickGift}>
            <GiftBox />
          </button>
        </div>

        <div className="result">
          <Result
            pairs={pairs}
            me={me}
            open={open}
            people={people}
            goDraw={() => actions.setTab('draw')}
            hide={() => {
              setOpen(false);
              setWho('');
            }}
          />
        </div>
      </div>
    </section>
  );
}

function Result({ pairs, me, open, people, goDraw, hide }) {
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
        <h3>先選你的名字</h3>
        <p className="note">選好後點左邊的禮物盒。</p>
      </>
    );
  if (!open)
    return (
      <>
        <h3>{me.name}，準備好了嗎？</h3>
        <p className="note">確認旁邊沒人偷看，再點禮物盒。</p>
      </>
    );

  const from = giverFor(pairs, people, me.id);
  const hasPhoto = isSafeImage(from?.photo);

  return (
    <>
      <p style={{ margin: '0 0 10px' }}>{me.name}，你抽中的禮物是</p>
      {hasPhoto && <img className="gphoto" src={from.photo} alt={from.gift} />}
      <div className="to">{from?.gift || '神秘禮物'}</div>
      <div className="wishbox">
        由 <b>{from?.name}</b> 準備{hasPhoto ? '' : '，還沒有照片，等交換當天揭曉！'}
        {from?.place && (
          <>
            <br />
            送禮地點：<b>{from.place}</b>
          </>
        )}
      </div>
      <div className="rules">
        <span>NT$500 以內</span>
        <span>2026/12/24</span>
        <span>公司茶水間</span>
      </div>
      <p className="note" style={{ marginTop: 12 }}>
        禮物請包裝好，卡片寫上祝福但不要署名！
      </p>
      <button className="pri" type="button" style={{ marginTop: 14 }} onClick={hide}>
        隱藏，換下一位
      </button>
    </>
  );
}

function GiftBox() {
  return (
    <svg viewBox="0 0 200 200">
      <rect x="30" y="90" width="140" height="100" rx="6" fill="#c8102e" />
      <rect x="92" y="90" width="16" height="100" fill="#e9b949" />
      <g className="lid">
        <rect x="22" y="66" width="156" height="30" rx="6" fill="#a50d26" />
        <rect x="92" y="66" width="16" height="30" fill="#e9b949" />
        <path d="M100 66 C70 30 50 50 70 62 Z M100 66 C130 30 150 50 130 62 Z" fill="#e9b949" />
      </g>
    </svg>
  );
}
