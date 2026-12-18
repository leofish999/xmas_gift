import { useEffect, useId, useRef } from 'react';

// 共用的確認視窗。用原生 <dialog>：按 Esc 或點背景可關閉，焦點會留在視窗內
// open：是否顯示；title：標題；children：說明文字；confirmText：確認按鈕的字
export default function ConfirmDialog({ open, title, children, confirmText = '確定', onCancel, onConfirm }) {
  const ref = useRef(null);
  const titleId = useId();

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
  }, [open]);

  return (
    <dialog
      ref={ref}
      className="confirm"
      aria-labelledby={titleId}
      onCancel={(e) => {
        e.preventDefault(); // 交給 React 狀態關閉
        onCancel();
      }}
      onClick={(e) => e.target === ref.current && onCancel()} // 點背景關閉
    >
      {open && (
        <>
          <h3 id={titleId}>{title}</h3>
          <p>{children}</p>
          <div className="row">
            <button className="ghost" type="button" onClick={onCancel} autoFocus>
              取消
            </button>
            <button className="pri" type="button" onClick={onConfirm}>
              {confirmText}
            </button>
          </div>
        </>
      )}
    </dialog>
  );
}
