  // 벽돌깨기 썸네일의 무지개 벽돌
  const colors = ['#ff5c7a', '#ff9f43', '#ffd84d', '#5be37d', '#4cc3ff', '#a77bff'];
  const rows = document.getElementById('brickRows');
  colors.forEach(c => { for (let i = 0; i < 10; i++) { const b = document.createElement('i'); b.style.background = c; rows.appendChild(b); } });

  // ---------- 방명록 (localStorage 저장) ----------
  const KEY = 'portfolio-guestbook';
  const form = document.getElementById('gbForm');
  const nameEl = document.getElementById('gbName');
  const workEl = document.getElementById('gbWork');
  const msgEl = document.getElementById('gbMsg');
  const list = document.getElementById('gbList');
  const countEl = document.getElementById('gbCount');

  const load = () => { try { return JSON.parse(localStorage.getItem(KEY)) || []; } catch { return []; } };
  const save = data => localStorage.setItem(KEY, JSON.stringify(data));

  function render() {
    const data = load();
    list.innerHTML = '';
    if (!data.length) {
      list.innerHTML = '<div class="empty">아직 방명록이 없어요. 첫 번째 소감을 남겨 주세요! ✍️</div>';
      return;
    }
    data.forEach(item => {
      const el = document.createElement('div');
      el.className = 'entry';
      const top = document.createElement('div'); top.className = 'top';
      const n = document.createElement('span'); n.className = 'name'; n.textContent = item.name;
      top.appendChild(n);
      if (item.work) { const w = document.createElement('span'); w.className = 'work'; w.textContent = item.work; top.appendChild(w); }
      const d = document.createElement('span'); d.className = 'date';
      d.textContent = new Date(item.time).toLocaleString('ko-KR', { dateStyle: 'medium', timeStyle: 'short' });
      const del = document.createElement('button'); del.className = 'del'; del.textContent = '삭제'; del.title = '이 글 삭제';
      del.onclick = () => { if (confirm('이 글을 삭제할까요?')) { save(load().filter(x => x.id !== item.id)); render(); } };
      d.appendChild(del);
      top.appendChild(d);
      const m = document.createElement('p'); m.className = 'msg'; m.textContent = item.msg;
      el.append(top, m);
      list.appendChild(el);
    });
  }

  msgEl.addEventListener('input', () => countEl.textContent = msgEl.value.length);
  form.addEventListener('submit', e => {
    e.preventDefault();
    const name = nameEl.value.trim(), msg = msgEl.value.trim();
    if (!name || !msg) return;
    const data = load();
    data.unshift({ id: Date.now() + Math.random(), name, work: workEl.value, msg, time: Date.now() });
    save(data);
    msgEl.value = ''; countEl.textContent = 0;
    render();
  });
  render();
