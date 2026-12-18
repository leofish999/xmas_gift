// 各版本頁首的文字。key 對應 Root.jsx 裡 PAGES 的 path
// title、comments 的 say、tagline 都可以放 JSX（例如 <del> 刪除線）
export const VERSION_TEXT = {
  xmas: {
    title: '聖誕交換禮物',
    tagline: '不管禮物是什麼，心意最重要',
  },

  special: {
    title: (
      <>
        聖誕交換<del>垃圾</del>禮物
      </>
    ),
    reveal:<>
        <del>竟然不是垃圾好失望，</del>希望大家都能抽到期待的禮物
      </>,
    comments: [
      {
        who: '交換禮物衛冕冠軍的媽媽',
        say: (
          <>
            我小孩的房間好亂，簡直跟福德坑一樣。難怪可以一直獲選交換<del>垃圾</del>禮物的冠軍
          </>
        ),
      },
      { who: '喜歡交換禮物的小美', say: '交換禮物的地點都可以，但是我覺得垃圾場比較好，比較好拿我想送的禮物' },
    ],
    tagline: (
      <>
        禮物不重要，心意最重要，<del>只要不要是垃圾就好</del>
      </>
    ),
    // 抽籤頁的標題（沒寫就是「抽籤」）
    drawTitle: (
      <>
        <del>撿垃圾</del>抽籤
      </>
    ),
  },

  date: {
    title: '聖誕交換禮物',
    // 標題旁的插圖：女生在槲寄生下祈禱（沒寫就是聖誕樹）
    art: 'mistletoe',
    tagline: '聖誕節最棒的地方，不只是收到禮物，而是能夠和不同的人相遇、交流，分享生活中的點滴。',
  },
};

export const textFor = (version) => VERSION_TEXT[version] ?? VERSION_TEXT.xmas;
