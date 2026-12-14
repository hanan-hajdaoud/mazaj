import { useEffect, useState } from "react";

const CART_STORAGE_KEY = "mazaj_cart_items_v1";

function loadInitialCart() {
  try {
    const saved = localStorage.getItem(CART_STORAGE_KEY);
    if (!saved) return [];
    const parsed = JSON.parse(saved);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function useCart() {
  const [items, setItems] = useState(loadInitialCart);

  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items));
    } catch {
    }
  }, [items]);

  function addToCart(product, quantity = 1) {
    if (!product || product.id === undefined || product.id === null) return;
    const qtyToAdd = Number(quantity);
    if (!Number.isFinite(qtyToAdd) || qtyToAdd <= 0) return;

    setItems((prevItems) => {
      const existingIndex = prevItems.findIndex(
        (item) => String(item.id) === String(product.id)
      );

      if (existingIndex !== -1) {
        return prevItems.map((item, index) =>
          index === existingIndex
            ? { ...item, quantity: (Number(item.quantity) || 0) + qtyToAdd }
            : item
        );
      }

      return [
        ...prevItems,
        {
          ...product,
          price: Number(product.price) || 0,
          quantity: qtyToAdd,
        },
      ];
    });
  }

  function removeFromCart(productId) {
    setItems((prevItems) =>
      prevItems.filter((item) => String(item.id) !== String(productId))
    );
  }

  function updateQuantity(productId, quantity) {
    const nextQty = Number(quantity);
    if (!Number.isFinite(nextQty) || nextQty <= 0) {
      removeFromCart(productId);
      return;
    }

    setItems((prevItems) =>
      prevItems.map((item) =>
        String(item.id) === String(productId)
          ? { ...item, quantity: nextQty }
          : item
      )
    );
  }

  function clearCart() {
    setItems([]);
  }

  const totalCount = items.reduce(
    (sum, item) => sum + (Number(item.quantity) || 0),
    0
  );

  const subtotal = items.reduce(
    (sum, item) => sum + (Number(item.price) || 0) * (Number(item.quantity) || 0),
    0
  );

  return {
    items,
    totalCount,
    subtotal,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
  };
}