import { useEffect, useState } from "react";

const CART_STORAGE_KEY = "mazaj_cart_items_v1";
const CART_SYNC_EVENT = "mazaj_cart_updated";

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

  // حفظ التعديلات وإشعار باقي المكونات فوراً
  function persistAndNotify(nextItems) {
    setItems(nextItems);
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(nextItems));
      window.dispatchEvent(new Event(CART_SYNC_EVENT));
    } catch {
      // تجاهل أخطاء التخزين إن وجدت
    }
  }

  // الاستماع لأي تحديث يطرأ على السلة من مكون آخر أو تبويب آخر
  useEffect(() => {
    function handleSync() {
      setItems(loadInitialCart());
    }

    window.addEventListener(CART_SYNC_EVENT, handleSync);
    window.addEventListener("storage", handleSync);

    return () => {
      window.removeEventListener(CART_SYNC_EVENT, handleSync);
      window.removeEventListener("storage", handleSync);
    };
  }, []);

  function addToCart(product, quantity = 1) {
    if (!product || product.id === undefined || product.id === null) return;
    const qtyToAdd = Number(quantity);
    if (!Number.isFinite(qtyToAdd) || qtyToAdd <= 0) return;

    const currentItems = loadInitialCart();
    const existingIndex = currentItems.findIndex(
      (item) => String(item.id) === String(product.id)
    );

    let nextItems;
    if (existingIndex !== -1) {
      nextItems = currentItems.map((item, index) =>
        index === existingIndex
          ? { ...item, quantity: (Number(item.quantity) || 0) + qtyToAdd }
          : item
      );
    } else {
      nextItems = [
        ...currentItems,
        {
          ...product,
          price: Number(product.price) || 0,
          quantity: qtyToAdd,
        },
      ];
    }

    persistAndNotify(nextItems);
  }

  function removeFromCart(productId) {
    const currentItems = loadInitialCart();
    const nextItems = currentItems.filter(
      (item) => String(item.id) !== String(productId)
    );
    persistAndNotify(nextItems);
  }

  function updateQuantity(productId, quantity) {
    const nextQty = Number(quantity);
    if (!Number.isFinite(nextQty) || nextQty <= 0) {
      removeFromCart(productId);
      return;
    }

    const currentItems = loadInitialCart();
    const nextItems = currentItems.map((item) =>
      String(item.id) === String(productId)
        ? { ...item, quantity: nextQty }
        : item
    );
    persistAndNotify(nextItems);
  }

  function clearCart() {
    persistAndNotify([]);
  }

  const totalCount = items.reduce(
    (sum, item) => sum + (Number(item.quantity) || 0),
    0
  );

  const subtotal = items.reduce(
    (sum, item) =>
      sum + (Number(item.price) || 0) * (Number(item.quantity) || 0),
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