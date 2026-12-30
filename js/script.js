/* VEAGLE – homepage logic. Edit the data arrays below to change content. */
const IMG = id => /[\/.]/.test(id) ? id : `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=900&q=80`; /* id = Unsplash photo id, or your own path like 'assets/images/tee.jpg' */
const FALLBACK = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='4' height='5'%3E%3Crect width='4' height='5' fill='%23181818'/%3E%3C/svg%3E";
const heroSlides = ['1607962837359-5e7e89f86776', '1461896836934-ffe607ba8211', '1758506971986-b0d0edebd8d5', '1571019613454-1cb2f99b2d8b']; /* hero carousel (Unsplash ids or your own paths) */
const categories = [['T-Shirts & Jerseys', '1583454110551-21f2fa2afe61'], ['Lowers & Track Pants', 'assets/images/product-1.jpg'], ['Shorts', '1461896836934-ffe607ba8211'], ['Jackets & Sets', 'assets/images/product-3.jpg']];
const newItems = [
  { n: 'VEAGLE Baggy Track Pants', p: 1599, o: 1999, a: 'assets/images/product-1.jpg', b: '1541534741688-6078c6bfb5c5' },
  { n: 'VEAGLE Tee & Shorts Training Set', p: 1799, o: 2299, a: 'assets/images/product-2.jpg', b: '1607962837359-5e7e89f86776' },
  { n: 'VEAGLE 4-Piece Performance Set', p: 3499, o: 4499, a: 'assets/images/product-3.jpg', b: '1599058917212-d750089bc07e' },
  { n: 'VEAGLE Dri-Fit Training T-Shirt', p: 899, a: '1583454110551-21f2fa2afe61', b: '1526506118085-60ce8714f8c5' }];
const bestItems = [
  { n: 'VEAGLE Running Shorts', p: 999, a: '1461896836934-ffe607ba8211', b: '1607962837359-5e7e89f86776' },
  { n: 'VEAGLE Gym T-Shirt', p: 1199, o: 1499, a: '1526506118085-60ce8714f8c5', b: '1583454110551-21f2fa2afe61' },
  { n: "VEAGLE Women's Training Set", p: 2199, o: 2799, a: '1571019613454-1cb2f99b2d8b', b: '1534438327276-14e5300c3a48' },
  { n: 'VEAGLE Pro Training Jacket', p: 2499, o: 3199, a: '1599058917212-d750089bc07e', b: '1517836357463-d25dfeac3438' }];
const why = [['bi-gem', 'Premium Quality', 'Carefully selected materials and superior finishing.'], ['bi-lightning-charge', 'Built for Sport', 'Engineered for the field, the gym and the street.'], ['bi-feather', 'Comfort First', 'Style and comfort in every move.'], ['bi-fingerprint', 'Unique Identity', 'Express yourself with bold fashion.']];
const ig = ['1607962837359-5e7e89f86776', '1461896836934-ffe607ba8211', '1571019613454-1cb2f99b2d8b', '1599058917212-d750089bc07e', '1526506118085-60ce8714f8c5', '1758506971986-b0d0edebd8d5'];
const inr = n => n.toLocaleString('en-IN'); /* Indian digit grouping: 1,49,900 */

const $ = (s, c = document) => c.querySelector(s), $$ = (s, c = document) => [...c.querySelectorAll(s)];
const img = (id, alt = '', cls = '') => `<img class="${cls}" loading="lazy" alt="${alt}" src="${IMG(id)}" onerror="this.onerror=null;this.src='${FALLBACK}'">`;

/* ---------- render ---------- */
const catData = {
  men: [['T-Shirts', '1583454110551-21f2fa2afe61'], ['Track Pants', 'assets/images/product-1.jpg'], ['Hoodies & Sweatshirts', '1526506118085-60ce8714f8c5'], ['Jackets', 'assets/images/product-3.jpg'], ['Shorts', '1461896836934-ffe607ba8211'], ['Training Sets', 'assets/images/product-2.jpg'], ['Singlets', '1599058917212-d750089bc07e']],
  women: [['T-Shirts', '1571019613454-1cb2f99b2d8b'], ['Tank Tops', '1517836357463-d25dfeac3438'], ['Tights', '1541534741688-6078c6bfb5c5'], ['Track Pants & Joggers', '1534438327276-14e5300c3a48'], ['Shorts', '1541534741688-6078c6bfb5c5'], ['Hoodies', '1534438327276-14e5300c3a48'], ['Jackets', '1517836357463-d25dfeac3438']]};
const activities = [['Running', '1758506971986-b0d0edebd8d5'], ['Training', '1599058917212-d750089bc07e'], ['Rest Day', '1583454110551-21f2fa2afe61'], ['Casual Wear', '1526506118085-60ce8714f8c5']];
const catCard = c => `<a href="#new" class="cat">${img(c[1], c[0])}<div><h3>${c[0]}</h3><span>Shop now <i class="bi bi-arrow-right"></i></span></div></a>`;
function renderCats(k) { $('#catRow').innerHTML = catData[k].map(catCard).join(''); $$('.tab').forEach(t => t.classList.toggle('on', t.dataset.tab === k)); }
renderCats('men');
$$('[data-tab]').forEach(b => b.addEventListener('click', () => renderCats(b.dataset.tab)));
$('#actGrid').innerHTML = activities.map((c, i) => `<div class="col-6 col-lg-3 fade" style="--s:${i * .1}s">${catCard(c)}</div>`).join('');
const card = (it, i, badge) => `<div class="col-6 col-lg-3 fade" style="--s:${i * .1}s"><article class="pc" data-name="${it.n}" data-price="${it.p}" data-img="${IMG(it.a)}">
 <div class="pimg"><span class="badge-v">${badge}</span>${it.o ? `<span class="badge-v off">-${Math.round((1 - it.p / it.o) * 100)}%</span>` : ''}<button class="heart" aria-label="Add to wishlist"><i class="bi bi-heart"></i></button>${img(it.a, it.n)}${img(it.b, '', 'alt-img')}
 <div class="quick"><button class="add">Add to bag</button><button class="qv-btn" aria-label="Quick view"><i class="bi bi-eye"></i></button></div></div>
 <h4>${it.n}</h4><div class="price">₹${inr(it.p)}${it.o ? `<s>₹${inr(it.o)}</s>` : ''}</div></article></div>`;
$('#newGrid').innerHTML = newItems.map((x, i) => card(x, i, 'New Arrival')).join('');
$('#bestGrid').innerHTML = bestItems.map((x, i) => card(x, i, 'Bestseller')).join('');
$('#whyGrid').innerHTML = why.map((w, i) => `<div class="col-sm-6 col-lg-3 fade" style="--s:${i * .12}s"><div class="why"><i class="bi ${w[0]}"></i><h5>${w[1]}</h5><p>${w[2]}</p></div></div>`).join('');
$('#igGrid').innerHTML = ig.map((id, i) => `<div class="col-4 col-lg-2 fade" style="--s:${i * .08}s"><a class="ig" href="https://instagram.com" target="_blank" rel="noopener" aria-label="Instagram post">${img(id, 'VEAGLE Instagram')}</a></div>`).join('');
$('#yr').textContent = new Date().getFullYear();
$('#heroTitle').innerHTML = $('#heroTitle').textContent.split(' ').map((w, i) => `<span class="word"><span style="--i:${i}">${w}</span></span>`).join('');

/* ---------- loader ---------- */
addEventListener('load', () => setTimeout(() => $('#loader').classList.add('done'), 700));

/* ---------- toast ---------- */
let tt; const toast = m => { const t = $('#toast'); t.textContent = m; t.classList.add('show'); clearTimeout(tt); tt = setTimeout(() => t.classList.remove('show'), 2400); };
$$('[data-toast]').forEach(b => b.addEventListener('click', () => toast(b.dataset.toast)));

/* ---------- cart + wishlist ---------- */
let cart = 0, wish = 0;
const bump = el => { el.classList.add('bump'); setTimeout(() => el.classList.remove('bump'), 300); };
const addToCart = name => { $('#cartCount').textContent = ++cart; bump($('#cartCount')); toast(`${name} added to bag`); };
document.addEventListener('click', e => {
  const c = e.target.closest('.pc'); if (!c) return;
  if (e.target.closest('.heart')) { const on = e.target.closest('.heart').classList.toggle('on'); wish += on ? 1 : -1; $('#wishCount').textContent = wish; bump($('#wishCount')); }
  else if (e.target.closest('.add')) addToCart(c.dataset.name);
  else if (e.target.closest('.qv-btn')) openQuick(c);
});

/* ---------- quick view ---------- */
const qv = new bootstrap.Modal('#qv'); let qvName = '';
$('#qvSizes').innerHTML = ['S', 'M', 'L', 'XL'].map((s, i) => `<button class="${i === 1 ? 'on' : ''}">${s}</button>`).join('');
$('#qvSizes').addEventListener('click', e => { if (e.target.tagName === 'BUTTON') { $$('#qvSizes button').forEach(b => b.classList.remove('on')); e.target.classList.add('on'); } });
function openQuick(c) { qvName = c.dataset.name; $('#qvImg').src = c.dataset.img; $('#qvName').textContent = qvName; $('#qvPrice').textContent = '₹' + inr(+c.dataset.price); qv.show(); }
$('#qvAdd').addEventListener('click', () => { addToCart(qvName); qv.hide(); });

/* ---------- search ---------- */
const S = $('#search'), all = [...newItems, ...bestItems];
const openS = () => { S.classList.add('open'); setTimeout(() => $('#searchInput').focus(), 300); }, closeS = () => S.classList.remove('open');
$('#searchOpen').onclick = openS; $('#searchClose').onclick = closeS; window.closeS = closeS;
addEventListener('keydown', e => e.key === 'Escape' && closeS());
$('#searchInput').addEventListener('input', e => {
  const q = e.target.value.trim().toLowerCase();
  $('#searchResults').innerHTML = !q ? '' : (all.filter(i => i.n.toLowerCase().includes(q)).map(i => `<div class="col-md-6"><a href="#new" class="sr" onclick="closeS()">${img(i.a, i.n)}<div>${i.n}<div class="price">₹${inr(i.p)}</div></div></a></div>`).join('') || '<p class="muted">No results. Try "shorts", "lower" or "t-shirt".</p>');
});

/* ---------- newsletter validation ---------- */
$$('.nl').forEach(f => f.addEventListener('submit', e => {
  e.preventDefault(); const i = $('input', f), m = $('.msg', f), ok = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(i.value.trim());
  i.classList.toggle('err', !ok); m.textContent = ok ? 'Thanks! You are on the list.' : 'Enter a valid email address.'; if (ok) f.reset();
}));

/* ---------- scroll: navbar, parallax, back-to-top ---------- */
const nav = $('#nav'), topBtn = $('#toTop'), par = $$('.parallax'), still = matchMedia('(prefers-reduced-motion:reduce)').matches;
let tick = false;
function onScroll() {
  nav.style.top = Math.max(0, 36 - scrollY) + 'px';
  nav.classList.toggle('solid', scrollY > 60); topBtn.classList.toggle('show', scrollY > 600);
  if (!still) par.forEach(p => { const r = p.parentElement.getBoundingClientRect(); if (r.bottom > 0 && r.top < innerHeight) p.style.transform = `translateY(${-r.top * p.dataset.speed}px)`; });
  tick = false;
}
addEventListener('scroll', () => { if (!tick) { tick = true; requestAnimationFrame(onScroll); } }, { passive: true }); onScroll();
topBtn.onclick = () => scrollTo({ top: 0, behavior: 'smooth' });
$$('#menu .nav-link').forEach(l => l.addEventListener('click', () => bootstrap.Collapse.getInstance('#menu')?.hide()));

/* ---------- scroll reveal ---------- */
const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: .15 });
$$('.fade').forEach(el => io.observe(el));

/* ---------- hero carousel (built from heroSlides above) ---------- */
$('#heroCarousel .carousel-inner').innerHTML = heroSlides.map((id, i) => `<div class="carousel-item${i ? '' : ' active'}"><div class="slide"><img class="slide-img" src="${IMG(id).replace('w=900', 'w=1920')}" alt="VEAGLE sportswear collection ${i + 1}"></div></div>`).join('');
$('#heroCarousel .carousel-indicators').innerHTML = heroSlides.map((_, i) => `<button type="button" data-bs-target="#heroCarousel" data-bs-slide-to="${i}" ${i ? '' : 'class="active" '}aria-label="Slide ${i + 1}"></button>`).join('');
