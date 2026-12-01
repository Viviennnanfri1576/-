// Данные аккаунтов хранятся в localStorage браузера
function getUsers() {
  return JSON.parse(localStorage.getItem('users') || '[]');
}

function doRegister(form) {
  var users = getUsers();
  var email = form.email.value.trim().toLowerCase();
  for (var i = 0; i < users.length; i++) {
    if (users[i].email === email) {
      document.getElementById('register-msg').textContent = 'Пользователь с такой почтой уже зарегистрирован';
      return false;
    }
  }
  users.push({ name: form.name.value.trim(), email: email, password: form.password.value });
  localStorage.setItem('users', JSON.stringify(users));
  localStorage.setItem('currentUser', form.name.value.trim());
  window.location.href = 'index.html';
  return false;
}

function doLogin(form) {
  var users = getUsers();
  var email = form.email.value.trim().toLowerCase();
  for (var i = 0; i < users.length; i++) {
    if (users[i].email === email && users[i].password === form.password.value) {
      localStorage.setItem('currentUser', users[i].name);
      window.location.href = 'index.html';
      return false;
    }
  }
  document.getElementById('login-msg').textContent = 'Неверная почта или пароль';
  return false;
}

function getCart() {
  return JSON.parse(localStorage.getItem('cart') || '[]');
}

function saveCart(cart) {
  localStorage.setItem('cart', JSON.stringify(cart));
}

function addToCart(title, price) {
  var cart = getCart();
  cart.push({ title: title, price: price });
  saveCart(cart);
  alert('Книга "' + title + '" добавлена в корзину');
}

function toggleMenu() {
    const menu = document.getElementById('mobileMenu');
    menu.classList.toggle('active');
}

function removeFromCart(index) {
  var cart = getCart();
  cart.splice(index, 1);
  saveCart(cart);
  renderCart();
}

function renderCart() {
  var cart = getCart();
  var list = document.getElementById('cart-list');
  var totalEl = document.getElementById('total');
  if (!list) return;
  list.innerHTML = '';
  var total = 0;
  if (cart.length === 0) {
    list.innerHTML = '<p>Корзина пуста</p>';
    totalEl.textContent = '';
    return;
  }
  for (var i = 0; i < cart.length; i++) {
    total += cart[i].price;
    var item = document.createElement('div');
    item.className = 'cart-item';
    item.innerHTML = '<span>' + cart[i].title + ' — ' + cart[i].price + ' руб</span>';
    var btn = document.createElement('button');
    btn.textContent = 'Удалить';
    btn.onclick = function(idx) { return function() { removeFromCart(idx); }; }(i);
    item.appendChild(btn);
    list.appendChild(item);
  }
  totalEl.textContent = 'Итого: ' + total + ' руб';
}

function checkout() {
  var cart = getCart();
  if (cart.length === 0) {
    document.getElementById('checkout-msg').textContent = 'Корзина пуста — добавьте книги в каталоге';
    return;
  }
  var user = localStorage.getItem('currentUser');
  var text = user ? ('Спасибо за заказ, ' + user + '! ') : 'Спасибо за заказ! ';
  saveCart([]);
  renderCart();
  document.getElementById('checkout-msg').textContent = text + 'Ваш заказ оформлен.';
}