export function addToCart(cart, product) {
  const existingItem = cart.find(item => item.id === product.id);
  if (existingItem) {
    existingItem.quantity += 1;
  } else {
    cart.push({ ...product, quantity: 1 });
  }
}

export function removeFromCart(cart, productId) {
  const index = cart.findIndex(item => item.id === productId);
  if (index !== -1) {
    cart.splice(index, 1);
  }
}

export function updateQuantity(cart, productId, amount) {
  const item = cart.find(item => item.id === productId);
  if (item) {
    item.quantity += amount;
    if (item.quantity <= 0) {
      removeFromCart(cart, productId);
    }
  }
}

export function calculateSubtotal(cart) {
  return cart.reduce((total, item) => total + item.price * item.quantity, 0);
}