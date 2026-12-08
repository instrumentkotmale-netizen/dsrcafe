/* ============ DSR Cafe – main script ============ */

/* ---- Opening hours (edit here: 0 = Sunday ... 6 = Saturday) ---- */
const HOURS = {
  0: [8, 22], 1: [7, 22], 2: [7, 22], 3: [7, 22], 4: [7, 22], 5: [7, 23], 6: [8, 23]
};
const DAY_NAMES = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

/* ---- Menu data (edit prices / items here) ---- */
const MENU = [
  // Coffee
  { name: 'Espresso', cat: 'coffee', price: 350, emoji: '☕', desc: 'Rich, bold single-shot espresso.' },
  { name: 'Cappuccino', cat: 'coffee', price: 550, emoji: '☕', desc: 'Espresso with silky steamed milk foam.', tag: 'Popular' },
  { name: 'Café Latte', cat: 'coffee', price: 580, emoji: '🥛', desc: 'Smooth espresso with creamy milk.' },
  { name: 'Caramel Macchiato', cat: 'coffee', price: 690, emoji: '🍯', desc: 'Vanilla, milk, espresso and caramel drizzle.', tag: 'Best Seller' },
  { name: 'Iced Coffee', cat: 'coffee', price: 620, emoji: '🧊', desc: 'Cold brewed coffee over ice with milk.' },
  { name: 'Mocha', cat: 'coffee', price: 650, emoji: '🍫', desc: 'Espresso, chocolate and steamed milk.' },
  // Tea
  { name: 'Ceylon Black Tea', cat: 'tea', price: 250, emoji: '🍵', desc: 'Pure Sri Lankan Ceylon tea, freshly brewed.', tag: 'Local Favourite' },
  { name: 'Milk Tea (Kiri Tea)', cat: 'tea', price: 280, emoji: '🥛', desc: 'Classic creamy Sri Lankan milk tea.' },
  { name: 'Masala Chai', cat: 'tea', price: 380, emoji: '🫖', desc: 'Spiced tea with cardamom, cinnamon & ginger.', tag: 'Popular' },
  { name: 'Green Tea', cat: 'tea', price: 300, emoji: '🍃', desc: 'Light, refreshing and full of antioxidants.' },
  { name: 'Iced Lemon Tea', cat: 'tea', price: 420, emoji: '🍋', desc: 'Chilled Ceylon tea with fresh lemon.' },
  { name: 'Ginger Tea', cat: 'tea', price: 300, emoji: '🫚', desc: 'Warming tea with fresh ginger.' },
  // Food
  { name: 'Chicken Kottu', cat: 'food', price: 1150, emoji: '🍛', desc: 'Chopped roti stir-fried with chicken, egg & veggies.', tag: 'Best Seller' },
  { name: 'Chicken Fried Rice', cat: 'food', price: 1200, emoji: '🍚', desc: 'Wok-fried rice with chicken, egg and vegetables.' },
  { name: 'Club Sandwich', cat: 'food', price: 950, emoji: '🥪', desc: 'Toasted bread, chicken, egg, lettuce & tomato.' },
  { name: 'Egg Sandwich', cat: 'food', price: 650, emoji: '🥚', desc: 'Soft egg filling on fresh bread.' },
  { name: 'Chicken Burger', cat: 'food', price: 1100, emoji: '🍔', desc: 'Juicy chicken patty with cheese and fries.' },
  { name: 'Pasta Alfredo', cat: 'food', price: 1350, emoji: '🍝', desc: 'Creamy white sauce pasta with chicken.' },
  { name: 'Egg Hoppers (2)', cat: 'food', price: 400, emoji: '🍳', desc: 'Crispy hoppers with soft egg, served with sambol.' },
  { name: 'Fish Bun', cat: 'food', price: 150, emoji: '🥟', desc: 'Freshly baked short-eat, spicy fish filling.' },
  // Desserts
  { name: 'Chocolate Brownie', cat: 'dessert', price: 480, emoji: '🍫', desc: 'Warm fudgy brownie with chocolate sauce.' },
  { name: 'Cheesecake Slice', cat: 'dessert', price: 650, emoji: '🍰', desc: 'Creamy baked cheesecake with berry topping.' },
  { name: 'Watalappan', cat: 'dessert', price: 450, emoji: '🍮', desc: 'Traditional Sri Lankan coconut custard.', tag: 'Traditional' },
  { name: 'Waffle & Ice Cream', cat: 'dessert', price: 890, emoji: '🧇', desc: 'Golden waffle, vanilla ice cream & syrup.' }
];

const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];

/* ---- Mobile navigation ---- */
const toggle = $('.menu-toggle');
const links = $('.nav-links');
if (toggle) {
  toggle.addEventListener('click', () => {
    const open = links.classList.toggle('open');
    toggle.textContent = open ? '✕' : '☰';
    toggle.setAttribute('aria-expanded', open);
  });
  $$('.nav-links a').forEach(a => a.addEventListener('click', () => {
    links.classList.remove('open');
    toggle.textContent = '☰';
  }));
}

/* ---- Active nav link ---- */
const current = location.pathname.split('/').pop() || 'index.html';
$$('.nav-links a').forEach(a => {
  if (a.getAttribute('href') === current) a.classList.add('active');
});

/* ---- Header shadow + back-to-top ---- */
const header = $('.site-header');
const toTop = $('#toTop');
window.addEventListener('scroll', () => {
  header.classList.toggle('scrolled', window.scrollY > 10);
  toTop.classList.toggle('show', window.scrollY > 400);
});
toTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

/* ---- Footer year ---- */
const yr = $('#year');
if (yr) yr.textContent = new Date().getFullYear();

/* ---- Scroll reveal ---- */
const io = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('visible'); io.unobserve(e.target); }
  });
}, { threshold: 0.12 });
$$('.reveal').forEach(el => io.observe(el));

/* ---- Open / Closed status (Sri Lanka time) ---- */
function slNow() {
  return new Date(new Date().toLocaleString('en-US', { timeZone: 'Asia/Colombo' }));
}
function fmt(h) {
  const ampm = h >= 12 ? 'PM' : 'AM';
  return `${((h + 11) % 12) + 1}:00 ${ampm}`;
}
function updateStatus() {
  const el = $('#openStatus');
  if (!el) return;
  const now = slNow();
  const [open, close] = HOURS[now.getDay()];
  const h = now.getHours() + now.getMinutes() / 60;
  const isOpen = h >= open && h < close;
  el.innerHTML = isOpen
    ? `<span class="dot open"></span> We're open now · until ${fmt(close)}`
    : `<span class="dot closed"></span> Closed now · opens ${fmt(open)}`;
}
updateStatus();

/* ---- Highlight today in the hours table ---- */
const todayRow = $(`.hours tr[data-day="${slNow().getDay()}"]`);
if (todayRow) todayRow.classList.add('today');

/* ---- Menu page: render, filter, search ---- */
const menuGrid = $('#menuGrid');
if (menuGrid) {
  const catLabel = { coffee: 'Coffee', tea: 'Tea', food: 'Food', dessert: 'Dessert' };
  let activeCat = 'all';
  let query = '';

  const render = () => {
    const items = MENU.filter(i =>
      (activeCat === 'all' || i.cat === activeCat) &&
      (i.name + ' ' + i.desc).toLowerCase().includes(query)
    );
    menuGrid.innerHTML = items.map(i => `
      <article class="item-card">
        <div class="item-img ${i.cat}">${i.emoji}</div>
        <div class="item-body">
          <div class="row"><h3>${i.name}</h3><span class="price">Rs. ${i.price.toLocaleString()}</span></div>
          <p>${i.desc}</p>
          <span class="tag">${i.tag || catLabel[i.cat]}</span>
        </div>
      </article>`).join('');
    $('.no-results').style.display = items.length ? 'none' : 'block';
  };

  $$('.filter-btn').forEach(btn => btn.addEventListener('click', () => {
    $$('.filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    activeCat = btn.dataset.cat;
    render();
  }));
  $('#search').addEventListener('input', e => { query = e.target.value.trim().toLowerCase(); render(); });

  // allow links like menu.html#tea
  const hash = location.hash.replace('#', '');
  if (catLabel[hash]) {
    activeCat = hash;
    $$('.filter-btn').forEach(b => b.classList.toggle('active', b.dataset.cat === hash));
  }
  render();
}

/* ---- Contact form validation ---- */
const form = $('#contactForm');
if (form) {
  const rules = {
    name: v => v.trim().length >= 2,
    phone: v => /^[0-9+\-\s]{9,15}$/.test(v.trim()),
    email: v => v.trim() === '' || /^\S+@\S+\.\S+$/.test(v.trim()),
    message: v => v.trim().length >= 5
  };
  form.addEventListener('submit', e => {
    e.preventDefault();
    let ok = true;
    Object.keys(rules).forEach(key => {
      const field = form.elements[key];
      const valid = rules[key](field.value);
      field.closest('.form-group').classList.toggle('invalid', !valid);
      if (!valid) ok = false;
    });
    if (!ok) return;

    const data = Object.fromEntries(new FormData(form));
    const text = `Hello DSR Cafe!%0AName: ${encodeURIComponent(data.name)}%0APhone: ${encodeURIComponent(data.phone)}%0ATopic: ${encodeURIComponent(data.topic)}%0A${encodeURIComponent(data.message)}`;
    const success = $('.success');
    success.style.display = 'block';
    success.innerHTML = `Thank you, ${data.name.replace(/</g, '&lt;')}! 🎉 We received your message.
      <br><a href="https://wa.me/94771234567?text=${text}" target="_blank" rel="noopener" style="text-decoration:underline">Send it on WhatsApp too</a>`;
    form.reset();
  });
}
