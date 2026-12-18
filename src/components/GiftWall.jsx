import { useRef, useState } from 'react';
import ConfirmDialog from './ConfirmDialog.jsx';

const COLORS = ['#c8102e', '#165741', '#b7791f', '#2b6cb0', '#7b3f98', '#d0544a', '#2f855a', '#975a16'];

const GENDERS = [
  ['m', '男'],
  ['f', '女'],
];

// 性別單選（男／女）。name 要每組不同，瀏覽器才不會把不同人的選項當成同一組
function GenderPicker({ name, value, onChange, missing }) {
  return (
    <fieldset className={`gender${missing ? ' missing' : ''}`}>
      <legend>性別</legend>
      <div className="gender-opts">
        {GENDERS.map(([v, l]) => (
          <label key={v}>
            <input type="radio" name={name} value={v} checked={value === v} onChange={() => onChange(v)} />
            <span>{l}</span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}

// needGender：聯誼版，每個人都一定要選性別
export default function GiftWall({ state, actions, notify, needGender }) {
  const { people } = state;
  // 等待確認要刪除的人；null 代表沒有開啟確認視窗
  const [pending, setPending] = useState(null);
  // 是否開啟「全部清除」確認視窗
  const [confirmClear, setConfirmClear] = useState(false);

  return (
    <section>
      <div className="sec-h">
        <div>
          <h2>禮物牆</h2>
          <p>{people.length} 份禮物。至少 3 人才能抽籤。</p>
        </div>
        {people.length > 0 && (
          <button className="ghost" type="button" onClick={() => setConfirmClear(true)}>
            全部清除
          </button>
        )}
      </div>

      <AddForm people={people} hasPairs={!!state.pairs} needGender={needGender} onAdd={actions.addPerson} notify={notify} />

      {people.length === 0 ? (
        <div className="empty">還沒有人加入，從上方新增第一位參加者吧！</div>
      ) : (
        <div className="plist">
          {people.map((p, i) => (
            <GiftCard key={p.id} person={p} color={COLORS[i % COLORS.length]} actions={actions} needGender={needGender} onRemove={() => setPending(p)} />
          ))}
        </div>
      )}

      <ConfirmDialog
        open={!!pending}
        title={`確定要移除 ${pending?.name} 嗎？`}
        confirmText="移除"
        onCancel={() => setPending(null)}
        onConfirm={() => {
          actions.removePerson(pending.id);
          setPending(null);
        }}
      >
        {pending?.name} 帶來的「{pending?.gift || '禮物'}」會從禮物牆上移除。
        {state.pairs && <b>目前的抽籤結果也會被清除，需要重新抽籤。</b>}
      </ConfirmDialog>

      <ConfirmDialog
        open={confirmClear}
        title="確定要清除全部禮物嗎？"
        confirmText="全部清除"
        onCancel={() => setConfirmClear(false)}
        onConfirm={() => {
          actions.clearAll();
          setConfirmClear(false);
        }}
      >
        禮物牆上的 {people.length} 份禮物都會被移除。
        {state.pairs && <b>目前的抽籤結果也會被清除，需要重新抽籤。</b>}
      </ConfirmDialog>
    </section>
  );
}

function AddForm({ people, hasPairs, needGender, onAdd, notify }) {
  const [name, setName] = useState('');
  const [gift, setGift] = useState('');
  const [gender, setGender] = useState('');
  // 按了加入卻沒選性別時，把性別欄標紅
  const [genderMissing, setGenderMissing] = useState(false);
  // 已抽完籤時，先暫存要加入的人，等使用者確認
  const [pendingAdd, setPendingAdd] = useState(null);
  const nameRef = useRef(null);

  const doAdd = (person) => {
    onAdd(person);
    setName('');
    setGift('');
    setGender('');
    nameRef.current?.focus();
  };

  const submit = (e) => {
    e.preventDefault();
    const n = name.trim();
    if (!n) return nameRef.current?.focus();
    if (people.some((p) => p.name === n)) return notify('這個名字已經有了');
    if (needGender && !gender) {
      setGenderMissing(true);
      return notify('一定要選性別');
    }
    const person = { name: n, gift: gift.trim(), ...(needGender && { gender }) };
    if (hasPairs) return setPendingAdd(person);
    doAdd(person);
  };

  return (
    <>
    <ConfirmDialog
      open={!!pendingAdd}
      title="已經抽完籤了"
      confirmText="仍要加入"
      onCancel={() => setPendingAdd(null)}
      onConfirm={() => {
        doAdd(pendingAdd);
        setPendingAdd(null);
      }}
    >
      如果仍要加入 {pendingAdd?.name}，<b>目前的抽籤結果會被清除，需要重新抽籤。</b>
    </ConfirmDialog>
    <form className={`card add${needGender ? ' has-gender' : ''}`} onSubmit={submit}>
      <div>
        <label htmlFor="newName">名稱</label>
        <input id="newName" ref={nameRef} maxLength={20} placeholder="例如：小明" value={name} onChange={(e) => setName(e.target.value)} />
      </div>
      {needGender && (
        <GenderPicker
          name="newGender"
          value={gender}
          missing={genderMissing}
          onChange={(v) => {
            setGender(v);
            setGenderMissing(false);
          }}
        />
      )}
      <div>
        <label htmlFor="newGift">帶來的禮物</label>
        <input id="newGift" maxLength={200} placeholder="例如：手沖咖啡組" value={gift} onChange={(e) => setGift(e.target.value)} />
      </div>
      <button className="pri" type="submit">
        加入
      </button>
    </form>
    </>
  );
}

// 禮物圖的背景色。避開紅色系，免得跟紅色禮物盒混在一起
const BG_COLORS = ['#165741', '#2b6cb0', '#7b3f98', '#975a16', '#2f855a', '#0f3d2e', '#2c5282', '#285e61', '#553c9a', '#744210'];

// 聯誼版的背景色：紅色、藍色都避開，免得跟男生的藍盒子、女生的紅盒子混在一起
const BG_COLORS_DATE = ['#165741', '#7b3f98', '#975a16', '#2f855a', '#0f3d2e', '#553c9a', '#744210'];

// 禮物盒顏色：一般是紅色；聯誼版男生藍色、女生紅色，還沒選性別是灰色
const BOX_DEFAULT = '#c8102e';
const BOX_BY_GENDER = { m: '#2563c9', f: '#c8102e' };
const BOX_NO_GENDER = '#8a9099';

// 依每個人的 id 挑一個看起來隨機、但每次都一樣的顏色（重新整理也不會變）
function bgFor(id, colors = BG_COLORS) {
  let h = 0;
  for (const ch of String(id)) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
  return colors[h % colors.length];
}

// 禮物示意圖：隨機底色、彩色盒子、金色緞帶和蝴蝶結，不含文字
function GiftPicture({ label, bg, box = BOX_DEFAULT }) {
  return (
    <svg className="gimg" viewBox="0 0 480 360" role="img" aria-label={label}>
      <rect width="480" height="360" fill={bg} />
      <rect x="150" y="150" width="180" height="140" fill={box} />
      <rect x="140" y="118" width="200" height="40" fill="rgba(0,0,0,.18)" />
      <g fill="#e9b949">
        <rect x="228" y="118" width="24" height="172" />
        <rect x="140" y="200" width="200" height="18" />
        <ellipse cx="214" cy="108" rx="28" ry="16" transform="rotate(-28.6 214 108)" />
        <ellipse cx="266" cy="108" rx="28" ry="16" transform="rotate(28.6 266 108)" />
      </g>
    </svg>
  );
}

function GiftCard({ person: p, color, actions, needGender, onRemove }) {
  return (
    <div className="person">
      <GiftPicture
        label={`${p.name}帶來的禮物`}
        bg={bgFor(p.id, needGender ? BG_COLORS_DATE : BG_COLORS)}
        box={needGender ? BOX_BY_GENDER[p.gender] ?? BOX_NO_GENDER : BOX_DEFAULT}
      />
      <div className="top">
        <span className="av" style={{ background: color }}>
          {p.name.slice(0, 1)}
        </span>
        <h3>{p.name}</h3>
      </div>

      {/* 之前在其他版本加入、還沒有性別的人，可以在這裡補選 */}
      {needGender && <GenderPicker name={`gender-${p.id}`} value={p.gender} missing={!p.gender} onChange={(v) => actions.setGender(p.id, v)} />}

      <div>
        <label htmlFor={`g-${p.id}`}>帶來的禮物</label>
        <textarea id={`g-${p.id}`} rows={2} maxLength={200} value={p.gift!=""?p.gift:"神秘禮物"} onChange={(e) => actions.setGift(p.id, e.target.value)} />
      </div>
      <button className="x" type="button" aria-label={`移除 ${p.name}`} title="移除" onClick={onRemove}>
        ×
      </button>
    </div>
  );
}
