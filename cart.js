/*
  SHNN Cart Store
  ---------------
  Shared localStorage-backed cart used across index/shop/collection/cart pages.
  Include this on every page that can add-to-cart or needs to show the cart count:

    <script src="cart.js" defer></script>

  Public API (all on window.SHNNCart):
    getCart()              -> array of { id, name, price, image, qty }
    addItem(product)       -> adds 1, or increments qty if id already in cart
    removeItem(id)
    setQty(id, qty)        -> qty <= 0 removes the item
    clearCart()
    getTotal()             -> number
    getCount()             -> total item count (sum of qty)

  Fires a "shnn-cart-updated" event on window whenever the cart changes,
  so any page can re-render without polling.
*/

(function () {
  const STORAGE_KEY = 'shnn_cart';

  function readCart() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch (e) {
      return [];
    }
  }

  function writeCart(cart) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(cart));
    window.dispatchEvent(new CustomEvent('shnn-cart-updated', { detail: { cart } }));
  }

  function addItem(product) {
    // product: { id, name, price, image }
    const cart = readCart();
    const existing = cart.find(item => item.id === product.id);
    if (existing) {
      existing.qty += 1;
    } else {
      cart.push({ ...product, qty: 1 });
    }
    writeCart(cart);
  }

  function removeItem(id) {
    const cart = readCart().filter(item => item.id !== id);
    writeCart(cart);
  }

  function setQty(id, qty) {
    let cart = readCart();
    if (qty <= 0) {
      cart = cart.filter(item => item.id !== id);
    } else {
      const item = cart.find(i => i.id === id);
      if (item) item.qty = qty;
    }
    writeCart(cart);
  }

  function clearCart() {
    writeCart([]);
  }

  function getTotal() {
    return readCart().reduce((sum, item) => sum + item.price * item.qty, 0);
  }

  function getCount() {
    return readCart().reduce((sum, item) => sum + item.qty, 0);
  }

  window.SHNNCart = {
    getCart: readCart,
    addItem,
    removeItem,
    setQty,
    clearCart,
    getTotal,
    getCount,
  };

  // Auto-update any element with [data-cart-count] on every page,
  // e.g. a badge on the "Cart" nav link: <a href="cart.html">Cart <span data-cart-count></span></a>
  function refreshBadges() {
    const count = getCount();
    document.querySelectorAll('[data-cart-count]').forEach(el => {
      el.textContent = count > 0 ? count : '';
      el.classList.toggle('has-items', count > 0);
    });
  }

  window.addEventListener('shnn-cart-updated', refreshBadges);
  document.addEventListener('DOMContentLoaded', refreshBadges);
})();
