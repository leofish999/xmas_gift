// 把使用者選的照片縮到長邊 720px，轉成 JPEG data URL，避免 localStorage 爆掉。
export function shrinkImage(file, maxSide = 720, quality = 0.78) {
  return new Promise((resolve, reject) => {
    if (!file || !/^image\//.test(file.type)) {
      reject(new Error('不是圖片檔'));
      return;
    }
    const url = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      const k = Math.min(1, maxSide / Math.max(img.width, img.height));
      const canvas = document.createElement('canvas');
      canvas.width = Math.round(img.width * k);
      canvas.height = Math.round(img.height * k);
      canvas.getContext('2d').drawImage(img, 0, 0, canvas.width, canvas.height);
      URL.revokeObjectURL(url);
      resolve(canvas.toDataURL('image/jpeg', quality));
    };
    img.onerror = () => {
      URL.revokeObjectURL(url);
      reject(new Error('圖片讀取失敗'));
    };
    img.src = url;
  });
}

// 只接受我們自己產生的 data URL，避免把奇怪的字串塞進 <img src>
export const isSafeImage = (u) =>
  /^data:image\/(jpeg|png|webp|gif);base64,[A-Za-z0-9+/=]+$/.test(u || '');

// 示範資料用的假禮物圖
export function fakeGiftImage(label, bg) {
  const c = document.createElement('canvas');
  c.width = 480;
  c.height = 360;
  const x = c.getContext('2d');
  x.fillStyle = bg;
  x.fillRect(0, 0, 480, 360);
  x.fillStyle = '#c8102e';
  x.fillRect(150, 150, 180, 140);
  x.fillStyle = 'rgba(0,0,0,.18)';
  x.fillRect(140, 118, 200, 40);
  x.fillStyle = '#e9b949';
  x.fillRect(228, 118, 24, 172);
  x.fillRect(140, 200, 200, 18);
  x.beginPath();
  x.ellipse(214, 108, 28, 16, -0.5, 0, Math.PI * 2);
  x.ellipse(266, 108, 28, 16, 0.5, 0, Math.PI * 2);
  x.fill();
  x.fillStyle = '#fff';
  x.font = '700 30px "Noto Sans TC", sans-serif';
  x.textAlign = 'center';
  x.fillText(label, 240, 330);
  return c.toDataURL('image/jpeg', 0.8);
}
