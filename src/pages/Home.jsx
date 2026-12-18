import Snow from '../components/Snow.jsx';
import { BASE } from '../lib/routes.js';

const ICONS = ['🎁', '🎄', '⭐'];

export default function Home({ pages }) {
  return (
    <div className="home">
      <Snow />
      <div className="wrap home-in">
        <h1>聖誕交換禮物</h1>
        <p>選一個頁面開始</p>
        <ul className="home-list">
          {pages.map((p, i) => (
            <li key={p.path}>
              <a className="home-card" href={`${BASE}${p.path}`}>
                <span className="home-icon" aria-hidden="true">
                  {ICONS[i % ICONS.length]}
                </span>
                <h2>{p.title}</h2>
                <span className="home-desc">{p.desc}</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
