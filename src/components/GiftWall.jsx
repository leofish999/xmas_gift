import { useRef, useState } from 'react';
import { shrinkImage, isSafeImage } from '../lib/image.js';

const COLORS = ['#c8102e', '#165741', '#b7791f', '#2b6cb0', '#7b3f98', '#d0544a', '#2f855a', '#975a16'];

export default function GiftWall({ state, actions, notify }) {
  const { people } = state;
  const withPhoto = people.filter((p) => p.photo).length;

  return (
    <section>
      <div className="sec-h">
        <div>
          <h2>禮物牆</h2>
          <p>
            {people.length} 份禮物，{withPhoto} 份已貼照片。至少 3 人才能抽籤。
          </p>
        </div>
      </div>

      <AddForm people={people} onAdd={actions.addPerson} notify={notify} />

      {state.sample && (
        <p className="note" style={{ margin: '10px 2px 0' }}>
          下方為示範名單，圖片是示意圖。照片在加入時就要附上，加入後無法更換；放錯照片只能刪除後重新加入。
        </p>
      )}

      {people.length === 0 ? (
        <div className="empty">還沒有人加入，從上方新增第一位參加者吧！</div>
      ) : (
        <div className="plist">
          {people.map((p, i) => (
            <GiftCard key={p.id} person={p} color={COLORS[i % COLORS.length]} actions={actions} />
          ))}
        </div>
      )}
    </section>
  );
}

function AddForm({ people, onAdd, notify }) {
  const [name, setName] = useState('');
  const [gift, setGift] = useState('');
  const [place, setPlace] = useState('');
  const [photo, setPhoto] = useState('');
  const fileRef = useRef(null);
  const nameRef = useRef(null);

  const onFile = async (e) => {
    const f = e.target.files[0];
    setPhoto('');
    if (!f) return;
    try {
      setPhoto(await shrinkImage(f));
    } catch {
      e.target.value = '';
      notify('這個檔案無法讀取，請換一張圖片');
    }
  };

  const submit = (e) => {
    e.preventDefault();
    const n = name.trim();
    if (!n) return nameRef.current?.focus();
    if (people.some((p) => p.name === n)) return notify('這個名字已經有了');
    if (!photo) {
      notify('請先選一張禮物照片');
      return fileRef.current?.focus();
    }
    onAdd({ name: n, gift: gift.trim(), place: place.trim(), photo });
    setName('');
    setGift('');
    setPlace('');
    setPhoto('');
    if (fileRef.current) fileRef.current.value = '';
    nameRef.current?.focus();
  };

  return (
    <form className="card add" onSubmit={submit}>
      <div>
        <label htmlFor="newName">名字</label>
        <input id="newName" ref={nameRef} maxLength={20} placeholder="例如：小明" value={name} onChange={(e) => setName(e.target.value)} />
      </div>
      <div>
        <label htmlFor="newGift">帶來的禮物</label>
        <input id="newGift" maxLength={200} placeholder="例如：手沖咖啡組" value={gift} onChange={(e) => setGift(e.target.value)} />
      </div>
      <div>
        <label htmlFor="newPlace">送禮地點</label>
        <input id="newPlace" maxLength={60} placeholder="例如：新北市蘆洲捷運站" value={place} onChange={(e) => setPlace(e.target.value)} />
      </div>
      <div>
        <label htmlFor="newPhoto">禮物照片（必填，加入後不能更改）</label>
        <div className="xfile">
          <input id="newPhoto" ref={fileRef} type="file" accept="image/*" onChange={onFile} />
          <span className="xfile-btn" aria-hidden="true">
            <GiftIcon />
            {photo ? '換一張' : '選擇照片'}
          </span>
          <span className="xfile-name">{photo ? '已選好照片 🎄' : '尚未選擇'}</span>
        </div>
      </div>
      <button className="pri" type="submit">
        加入
      </button>
      {photo && (
        <div className="pv" style={{ gridColumn: '1 / -1' }}>
          <img src={photo} alt="預覽" />
          <span className="note">確認是這張嗎？按「加入」後就不能更換了。</span>
        </div>
      )}
    </form>
  );
}

function GiftIcon() {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
      <rect x="3" y="10" width="18" height="11" rx="1.5" fill="#fff" />
      <rect x="2" y="7" width="20" height="4" rx="1" fill="#fff" />
      <rect x="10.5" y="7" width="3" height="14" fill="#e9b949" />
      <path d="M12 7C9 2 5 4 7.5 7M12 7c3-5 7-3 4.5 0" stroke="#e9b949" strokeWidth="2" fill="none" strokeLinecap="round" />
    </svg>
  );
}

function GiftCard({ person: p, color, actions }) {
  const ok = isSafeImage(p.photo);
  return (
    <div className="person">
      <figure className={`ph ${ok ? 'has' : ''}`}>
        {ok ? (
          <>
            <img src={p.photo} alt={`${p.name}帶來的禮物：${p.gift}`} />
            <span className="lock">已鎖定</span>
          </>
        ) : (
          <span className="hint">沒有照片</span>
        )}
      </figure>

      <div className="top">
        <span className="av" style={{ background: color }}>
          {p.name.slice(0, 1)}
        </span>
        <h3>{p.name}</h3>
      </div>

      <div>
        <label htmlFor={`g-${p.id}`}>帶來的禮物</label>
        <textarea id={`g-${p.id}`} rows={2} maxLength={200} value={p.gift} onChange={(e) => actions.setGift(p.id, e.target.value)} />
      </div>

      <div>
        <label htmlFor={`pl-${p.id}`}>送禮偏好地點</label>
        <p>{p.place || '沒有填'}</p>
      </div>
    </div>
  );
}
