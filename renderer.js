(() => {
  const memo = document.getElementById('memo');

  if (!memo) return;

  const STORAGE_KEY = 'memoo:content:v1';
  let debounceTimer = null;
  const DEBOUNCE_MS = 300;

  const saveContent = () => {
    try {
      const content = memo.innerHTML;
      localStorage.setItem(STORAGE_KEY, content);
    } catch (_) {
    }
  };

  const restoreContent = () => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved !== null) {
        memo.innerHTML = saved;
      }
    } catch (_) {
    }
  };

  // 초기 로드 시 저장된 내용 복원
  restoreContent();

  // 입력/변경 이벤트에 디바운스 저장
  const onChange = () => {
    if (debounceTimer) clearTimeout(debounceTimer);
    debounceTimer = setTimeout(saveContent, DEBOUNCE_MS);
  };

  memo.addEventListener('input', onChange);
  memo.addEventListener('keyup', onChange);
  memo.addEventListener('paste', onChange);
  memo.addEventListener('cut', onChange);
  memo.addEventListener('blur', saveContent);
})();


