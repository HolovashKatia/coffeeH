const products = [
  {
    title: "Кава Лате",
    category: "кава",
    img: "images/лате.jpg",
    desc: "Ніжний смак з молочною пінкою.",
    price: 55
  },
  {
    title: "Капучино",
    category: "кава",
    img: "images/капуч.jpg",
    desc: "Класичний італійський напій.",
    price: 60
  },
  {
    title: "Американо",
    category: "кава",
    img: "images/амерекано.jpg",
    desc: "Міцна чорна кава для справжніх гурманів.",
    price: 45
  },
  {
    title: "Матча лате",
    category: "матча",
    img: "images/матча_лате.jpg",
    desc: "Кремовий, насичений смак із легкою терпкістю.",
    price: 90
  },
  {
    title: "Чай зелений",
    category: "чай",
    img: "images/чай.зел",
    desc: "Природний заряд енергії та гармонії для тебе.",
    price: 45
  },
  {
    title: "Чай чорний",
    category: "чай",
    img: "images/чай.чорн.jpg",
    desc: "Насичений класичний смак із приємною терпкістю.",
    price: 45
  },
  {
    title: "Чізкейк",
    category: "десерти",
    img: "images/чизкейк.jpg",
    desc: "Ніжний сирний десерт з хрусткою основою.",
    price: 70
  },
  {
    title: "Мафін",
    category: "десерти",
    img: "images/мафин.jpg",
    desc: "Свіжоспечений кекс, що просто тане у роті.",
    price: 60
  }
];

function renderMenu() {
  const category = document.getElementById('category').value;
  const search = document.getElementById('search').value.trim().toLowerCase();
  const cards = document.getElementById('menu-cards');
  cards.innerHTML = '';
  let filtered = products.filter(p =>
    (category === 'all' || p.category === category) &&
    (p.title.toLowerCase().includes(search))
  );
  if (filtered.length === 0) {
    cards.innerHTML = '<div style="text-align:center;width:100%;">Нічого не знайдено</div>';
    return;
  }
  filtered.forEach(product => {
    const card = document.createElement('div');
    card.className = 'menu-card';
    card.innerHTML = `
      <img src="${product.img}" alt="${product.title}">
      <h3>${product.title}</h3>
      <p>${product.desc}</p>
      <div class="price">${product.price} грн</div>
      <div class="product-actions">
        <input type="number" min="1" value="1">
        <button class="add-to-cart">Додати до замовлення</button>
      </div>
    `;
    card.querySelector('.add-to-cart').onclick = function() {
      const qty = parseInt(card.querySelector('input[type="number"]').value);
      let cart = JSON.parse(localStorage.getItem('cart')) || [];
      const existing = cart.find(item => item.title === product.title);
      if (existing) {
        existing.qty = parseInt(existing.qty) + qty;
      } else {
        cart.push({ title: product.title, price: product.price, img: product.img, qty: qty });
      }
      localStorage.setItem('cart', JSON.stringify(cart));
      alert('Товар додано до кошика!');
    };
    cards.appendChild(card);
  });
}

document.getElementById('category').onchange = renderMenu;
document.getElementById('search').oninput = renderMenu;
window.onload = renderMenu;