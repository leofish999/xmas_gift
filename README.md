# 聖誕交換禮物（React 版）

Vite + React 18，沒有其他套件。

## 啟動

```bash
npm install
npm run dev      # 開發模式，預設 http://localhost:5173
npm run build    # 輸出到 dist/
```

## 結構

```
src/
  App.jsx                 狀態集中在這裡（people / pairs / seen / tab），所有 actions 也在這
  styles.css
  lib/
    event.js              活動設定（寫死，畫面上不能改）
    storage.js            localStorage 讀寫、示範資料
    draw.js               抽籤演算法 drawPairs()、giverFor()
    image.js              照片縮圖 shrinkImage()、示範假圖
  components/
    Hero.jsx              標題、聖誕倒數、聖誕樹
    Snow.jsx              飄雪 canvas
    Tabs.jsx
    GiftWall.jsx          禮物牆：新增（照片必填）、禮物卡（照片鎖定）
    DrawPanel.jsx         抽籤前檢查、揭曉進度、主辦人檢視
    RevealPanel.jsx       選名字 → 打開禮物盒 → 看抽中的禮物
    Toast.jsx
```

## 資料格式

```js
{
  tab: 'people' | 'draw' | 'reveal',
  people: [{ id, name, gift, photo /* JPEG data URL */, avoid /* 不想抽到的人的 id */ }],
  pairs: { [giverId]: receiverId } | null,   // giver 帶來的禮物給 receiver
  seen: { [personId]: true },
}
```

## 接後端時要改的地方

- `lib/storage.js` 的 `loadState` / `saveState` 換成 API 呼叫。
- 照片改成上傳檔案（multipart），資料庫只存網址；「加入後不能改照片」要在後端擋。
- 抽籤 `drawPairs()` 建議搬到後端執行，前端只拿得到「自己抽中的禮物」，主辦人檢視再另外給權限。
