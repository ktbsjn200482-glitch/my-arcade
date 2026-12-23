// 모든 페이지 맨 위에 같은 메뉴를 넣습니다.
// 메뉴를 바꾸고 싶으면 아래 MENU만 고치면 네 페이지에 모두 반영돼요.
(() => {
  const MENU = [
    { label: '소개',        href: 'index.html#about' },
    { label: '🧱 벽돌깨기',  href: 'my-arcade/game.html' },
    { label: '🏠 우리 집 3D', href: 'my-arcade/home-3d.html' },
    { label: '🏝️ 해변 섬 RPG', href: '3d-실습/world.html' },
    { label: '방명록',      href: 'index.html#guestbook' },
  ];

  // common.js가 있는 폴더(포트폴리오 맨 위 폴더)를 기준으로 링크를 만듭니다.
  const script = document.currentScript;
  const root = new URL('.', script.src);
  const overlay = script.dataset.overlay !== undefined;   // 3D 페이지: 그림 위에 띄우기

  const here = decodeURI(location.pathname);
  const nav = document.createElement('header');
  nav.className = 'site-nav' + (overlay ? ' overlay' : '');
  nav.innerHTML = `
    <div class="inner">
      <a class="logo" href="${new URL('index.html', root).href}">🎮 <span class="txt"><span>My</span> Portfolio</span></a>
      <nav><ul></ul></nav>
    </div>`;
  const ul = nav.querySelector('ul');
  MENU.forEach(m => {
    const url = new URL(m.href, root);
    const a = document.createElement('a');
    a.className = 'item';
    a.href = url.href;
    a.textContent = m.label;
    // 지금 보고 있는 작품 페이지면 강조
    if (!url.hash && decodeURI(url.pathname) === here) a.classList.add('active');
    // 메뉴를 누른 뒤에도 키보드 조작이 게임으로 가도록 포커스를 풀어 줌
    a.addEventListener('mouseup', () => a.blur());
    const li = document.createElement('li');
    li.appendChild(a);
    ul.appendChild(li);
  });
  document.body.prepend(nav);

  // 첫 페이지(index.html)에서는 스크롤 위치에 따라 소개/방명록 메뉴를 강조
  const sections = [...document.querySelectorAll('main section[id]')];
  if (!sections.length) return;
  const links = [...ul.querySelectorAll('a')].filter(a => a.hash);
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) links.forEach(a => a.classList.toggle('active', a.hash === '#' + e.target.id));
    });
  }, { rootMargin: '-40% 0px -55% 0px' });
  sections.forEach(s => io.observe(s));
})();
