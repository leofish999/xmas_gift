import { useEffect, useState } from 'react';
import Snow from './Snow.jsx';
import MistletoeGirl from './MistletoeGirl.jsx';
import { formatTarget } from '../lib/target.js';

// value：開獎時間（由 App 管理，開獎頁也會用到）
function useCountdown(value) {
  // useState / useEffect 只能在元件或自訂 hook 裡面呼叫
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const t = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(t);
  }, []);

  const ms = Math.max(0, new Date(value) - now);
  return {
    target: formatTarget(value),
    isToday: ms === 0,
    parts: [
      [Math.floor(ms / 864e5), '天'],
      [Math.floor(ms / 36e5) % 24, '時'],
      [Math.floor(ms / 6e4) % 60, '分'],
      [Math.floor(ms / 1e3) % 60, '秒'],
    ],
  };
}

// text：這個版本的頁首文字，見 versionText.jsx
export default function Hero({ value, onChange, text }) {
  const { target, isToday, parts } = useCountdown(value);
  const change = (v) => v && onChange(v); // 清空欄位時保留原本的時間
  return (
    <header className="hero">
      <Snow />
      <div className="wrap">
        <div>
          <h1 contentEditable="plaintext-only" suppressContentEditableWarning>{text.title}</h1>
          {text.comments&&<ul className="comments" aria-label="大家的留言">
            {text.comments.map((c) => (
              <li key={c.who}>
                <b>{c.who}</b>
                <p>{c.say}</p>
              </li>
            ))}
          </ul>}
          <p contentEditable="plaintext-only" suppressContentEditableWarning>{text.tagline}</p>
          <p>{target} 準時開獎</p>
          <div className="pick">
            <label htmlFor="target">開獎時間</label>
            <input id="target" type="datetime-local" value={value} onChange={(e) => change(e.target.value)} />
          </div>
          <div className="cd" aria-label="距離開獎倒數">
            {isToday ? (
              <div>
                <b>🎄</b>
                <span>聖誕快樂</span>
              </div>
            ) : (
              parts.map(([v, l]) => (
                <div key={l}>
                  <b>{String(v).padStart(2, '0')}</b>
                  <span>{l}</span>
                </div>
              ))
            )}
          </div>
        </div>
        {text.art === 'mistletoe' ? <MistletoeGirl /> : <Tree />}
      </div>
    </header>
  );
}

function Tree() {
  return (
    <svg className="tree" viewBox="0 0 240 260" aria-hidden="true">
      <polygon points="120,18 196,128 44,128" fill="#1f7a55" />
      <polygon points="120,58 212,188 28,188" fill="#196b4a" />
      <polygon points="120,104 226,236 14,236" fill="#145c3f" />
      <rect x="106" y="236" width="28" height="20" fill="#6b4226" />
      <polygon
        points="120,2 126,16 141,16 129,25 134,40 120,31 106,40 111,25 99,16 114,16"
        fill="#e9b949"
      />
      <g fill="#c8102e">
        <circle cx="96" cy="112" r="7" />
        <circle cx="150" cy="160" r="7" />
        <circle cx="78" cy="212" r="7" />
        <circle cx="170" cy="220" r="7" />
      </g>
      <g fill="#e9b949">
        <circle cx="140" cy="96" r="5" />
        <circle cx="92" cy="168" r="5" />
        <circle cx="128" cy="206" r="5" />
      </g>
      <path
        d="M62 128 Q120 150 178 128 M48 188 Q120 214 196 188"
        stroke="#f7f3ea"
        strokeWidth="3"
        fill="none"
        opacity=".7"
      />
    </svg>
  );
}
