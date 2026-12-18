// 聯誼版頁首插圖：穿聖誕裝的女生側身站在槲寄生下，閉眼雙手合十祈禱
// 和聖誕樹一樣用 .tree 的尺寸，所以版面不用另外調整
const SKIN = '#f7d6bf';
const SKIN_LINE = '#e3b497';
const HAIR = '#4a2c1d';
const RED = '#c8102e';
const FUR = '#fbf7ef';

// 小愛心，(x, y) 是左上角
const Heart = ({ x, y, s = 1, fill = '#f4a6c0' }) => (
  <path
    transform={`translate(${x} ${y}) scale(${s})`}
    d="M6 12 C2 9 0 6.5 0 4 C0 1.5 2 0 4 0 C5 0 6 .8 6 2 C6 .8 7 0 8 0 C10 0 12 1.5 12 4 C12 6.5 10 9 6 12 Z"
    fill={fill}
  />
);

export default function MistletoeGirl() {
  return (
    <svg className="tree" viewBox="0 0 240 260" aria-hidden="true">
      {/* 槲寄生：吊繩、紅色蝴蝶結、綠葉和白色果實 */}
      {/* 往上移一點，跟帽子留空隙；葉子用亮一點的綠，才不會跟深綠底色混在一起 */}
      <g transform="translate(-80 -8)">
      <line x1="120" y1="0" x2="120" y2="20" stroke="#e9b949" strokeWidth="2" />
      <g fill="#6cc48a">
        <ellipse cx="104" cy="32" rx="16" ry="7" transform="rotate(-28 104 32)" />
        <ellipse cx="136" cy="32" rx="16" ry="7" transform="rotate(28 136 32)" />
      </g>
      <g fill="#4fae70">
        <ellipse cx="111" cy="40" rx="11" ry="5.5" transform="rotate(-62 111 40)" />
        <ellipse cx="129" cy="40" rx="11" ry="5.5" transform="rotate(62 129 40)" />
      </g>
      <g fill={FUR}>
        <circle cx="115" cy="34" r="4" />
        <circle cx="125" cy="34" r="4" />
        <circle cx="120" cy="40" r="4" />
      </g>
      <g fill={RED}>
        <ellipse cx="112" cy="21" rx="8" ry="5" transform="rotate(-20 112 21)" />
        <ellipse cx="128" cy="21" rx="8" ry="5" transform="rotate(20 128 21)" />
        <circle cx="120" cy="22" r="3.5" />
      </g>
      </g>

      {/* 祈禱的小愛心 */}
      {/* <Heart x={66} y={60} s={1.1} />
      <Heart x={170} y={100} s={0.8} />
      <Heart x={168} y={24} s={0.6} fill="#e9b949" /> */}

      {/* 地上的影子 */}
      <ellipse cx="120" cy="251" rx="42" ry="5" fill="rgba(0,0,0,.22)" />

      {/* 側身站、面向左邊（標題的方向） */}
      {/* 披在背後的長髮 */}
      <path d="M112 70 Q148 64 147 100 Q151 136 139 154 Q126 152 125 122 L118 92 Z" fill={HAIR} />

      {/* 腿和靴子：後腳顏色深一點，看起來有前後 */}
      <rect x="121" y="210" width="9" height="30" fill={SKIN_LINE} />
      <rect x="114" y="238" width="20" height="10" rx="5" fill="#111" />
      <rect x="110" y="210" width="9" height="30" fill={SKIN} />
      <rect x="100" y="238" width="21" height="10" rx="5" fill="#222" />

      {/* 聖誕洋裝（側面）、毛邊裙擺、腰帶 */}
      <path d="M110 122 Q124 118 132 124 L156 206 Q120 216 86 206 Z" fill={RED} />
      <path d="M85 202 Q120 212 157 202 L158 214 Q120 225 84 214 Z" fill={FUR} />
      <rect x="97" y="166" width="48" height="9" fill="#1d1d1d" />
      <rect x="98" y="163.5" width="9" height="14" rx="2" fill="none" stroke="#e9b949" strokeWidth="3" />

      {/* 脖子、毛領 */}
      <rect x="113" y="108" width="10" height="16" fill={SKIN} />
      <ellipse cx="121" cy="124" rx="14" ry="6" fill={FUR} />

      {/* 手臂：上臂往下到手肘，前臂往上折，把手舉到下巴前 */}
      {/* 袖子比洋裝亮一點，外面再描一圈細細的深紅邊，手臂在紅洋裝前面看得出來、又不會太搶眼 */}
      <path d="M122 130 L131 150 L106 128" fill="none" stroke="#8f0b22" strokeWidth="13" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M122 130 L131 150 L106 128" fill="none" stroke="#dc2343" strokeWidth="11" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="105" cy="128" r="6" fill={FUR} />

      {/* 側臉：鼻子在左邊，閉眼、腮紅、微笑 */}
      <circle cx="116" cy="92" r="22" fill={SKIN} />
      <circle cx="95" cy="96" r="3.5" fill={SKIN} />
      <path d="M94 88 Q96 68 118 68 Q140 68 140 92 Q140 104 134 113 Q130 96 122 86 Q110 80 94 88 Z" fill={HAIR} />
      <circle cx="127" cy="96" r="4.5" fill={SKIN} />
      <g fill="none" stroke="#3b2a20" strokeWidth="2.2" strokeLinecap="round">
        <path d="M101 93 Q105 97 109 93" />
        <path d="M99 106 Q102 108 105 106" />
      </g>
      <circle cx="108" cy="102" r="4" fill="#f4a6a6" opacity=".75" />

      {/* 握在一起的手，舉在下巴前（畫在臉後面，才會蓋在臉前方）：一個圓，加幾條線表示交扣的手指 */}
      <circle cx="98" cy="122" r="9" fill={SKIN} />
      <g stroke={SKIN_LINE} strokeWidth="1.5" strokeLinecap="round">
        <line x1="91" y1="118" x2="102" y2="118" />
        <line x1="89.5" y1="122" x2="103" y2="122" />
        <line x1="91" y1="126" x2="102" y2="126" />
      </g>

      {/* 聖誕帽：往後戴，帽尖往後（右邊）垂、白色毛邊、毛球 */}
      <path d="M96 70 Q104 46 128 44 Q150 44 166 62 L158 68 Q148 58 138 58 Q143 64 142 70 Z" fill={RED} />
      <rect x="92" y="67" width="51" height="11" rx="5.5" fill={FUR} transform="rotate(-6 117 72)" />
      <circle cx="165" cy="66" r="7" fill={FUR} />
    </svg>
  );
}
