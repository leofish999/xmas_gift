import { useRef, useState } from 'react';

const COLORS = ['#c8102e', '#165741', '#b7791f', '#2b6cb0', '#7b3f98', '#d0544a', '#2f855a', '#975a16'];

export default function GiftWall({ state, actions, notify }) {
  const { people } = state;

  return (
    <section>
      <div className="sec-h">
        <div>
          <h2>禮物牆</h2>
          <p>{people.length} 份禮物。至少 3 人才能抽籤。</p>
        </div>
      </div>

      <AddForm people={people} onAdd={actions.addPerson} notify={notify} />

      {state.sample && (
        <p className="note" style={{ margin: '10px 2px 0' }}>
          下方為示範名單。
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
  const nameRef = useRef(null);

  const submit = (e) => {
    e.preventDefault();
    const n = name.trim();
    if (!n) return nameRef.current?.focus();
    if (people.some((p) => p.name === n)) return notify('這個名字已經有了');
    onAdd({ name: n, gift: gift.trim(), place: place.trim() });
    setName('');
    setGift('');
    setPlace('');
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
      <button className="pri" type="submit">
        加入
      </button>
    </form>
  );
}

function GiftCard({ person: p, color, actions }) {
  return (
    <div className="person">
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
      <button className="x" type="button" aria-label={`移除 ${p.name}`} title="移除" onClick={() => actions.removePerson(p.id)}>
        ×
      </button>
    </div>
  );
}
