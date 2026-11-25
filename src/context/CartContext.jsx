import { createContext, useState, useEffect } from "react";

// Langkah 1: Inisialisasi React Context untuk keranjang belanja multi-item
// eslint-disable-next-line react-refresh/only-export-components
export const CartContext = createContext(null);

const STORAGE_KEY = "shafina_cart";

// Langkah 1.1: Kunci unik baris keranjang. Produk yang sama dengan status (Ready/PO) atau opsi kustom berbeda
// menjadi baris terpisah, sehingga mengubah jumlah satu baris tidak ikut mengubah baris lain.
function buildCartKey(item) {
  return [item.id, item.status || "ready", item.colorVariant || "", item.nameInitial || "", item.customNotes || ""].join("::");
}

// Langkah 2: Komponen Provider Keranjang Belanja dengan persistensi otomatis ke localStorage
export function CartProvider({ children }) {
  const [cartItems, setCartItems] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      const parsed = saved ? JSON.parse(saved) : [];
      // Data lama di localStorage belum punya cartKey: lengkapi saat dimuat
      return Array.isArray(parsed) ? parsed.map((item) => ({ ...item, cartKey: item.cartKey || buildCartKey(item) })) : [];
    } catch (error) {
      console.error("[CartProvider] Gagal memuat keranjang dari localStorage:", error);
      return [];
    }
  });

  const [isCartOpen, setIsCartOpen] = useState(false);

  // Langkah 2.1: Sinkronisasi setiap perubahan item keranjang ke localStorage
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(cartItems));
    } catch (error) {
      console.error("[CartProvider] Gagal menyimpan keranjang ke localStorage:", error);
    }
  }, [cartItems]);

  // Langkah 2.2: Fungsi menambah produk ke dalam keranjang
  const addToCart = (product, quantity = 1, options = {}) => {
    if (!product || !product.id) return;

    const newItem = {
      id: product.id,
      name: product.name,
      price: Number(product.price) || 0,
      category: product.category,
      status: product.status || "ready",
      imageUrl: product.image_url || "",
      poDurationDays: product.po_duration_days || 0,
      quantity: Math.max(1, quantity),
      customNotes: options.customNotes || "",
      colorVariant: options.colorVariant || "",
      nameInitial: options.nameInitial || "",
    };
    newItem.cartKey = buildCartKey(newItem);

    setCartItems((prevItems) => {
      // Gabungkan hanya dengan baris yang benar-benar sama (tanpa mengubah objek lama secara langsung)
      const exists = prevItems.some((item) => item.cartKey === newItem.cartKey);
      if (exists) {
        return prevItems.map((item) =>
          item.cartKey === newItem.cartKey ? { ...item, quantity: item.quantity + newItem.quantity } : item
        );
      }
      return [...prevItems, newItem];
    });

    setIsCartOpen(true);
  };

  // Langkah 2.3: Fungsi memperbarui kuantitas satu baris keranjang (berdasarkan cartKey, bukan id produk)
  const updateQuantity = (cartKey, newQuantity) => {
    if (newQuantity <= 0) {
      removeFromCart(cartKey);
      return;
    }
    setCartItems((prev) =>
      prev.map((item) => (item.cartKey === cartKey ? { ...item, quantity: newQuantity } : item))
    );
  };

  // Langkah 2.4: Fungsi menghapus satu baris dari keranjang
  const removeFromCart = (cartKey) => {
    setCartItems((prev) => prev.filter((item) => item.cartKey !== cartKey));
  };

  // Langkah 2.5: Fungsi mengosongkan seluruh keranjang belanja
  const clearCart = () => setCartItems([]);

  // Langkah 2.6: Kalkulator Pintar Pembayaran Campuran (Mixed Cart DP & Lunas)
  const calculateCartSummary = () => {
    const totalCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);
    const totalPrice = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);

    const readyItems = cartItems.filter((item) => item.status === "ready");
    const poItems = cartItems.filter((item) => item.status === "po");

    const readyTotal = readyItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
    const poTotal = poItems.reduce((sum, item) => sum + item.price * item.quantity, 0);

    const hasPoItems = poItems.length > 0;
    const poDpAmount = Math.round(poTotal * 0.2); // Wajib DP 20% untuk porsi PO
    const poRemainingAmount = poTotal - poDpAmount; // Sisa 80% porsi PO

    // Total pembayaran awal = Lunas Ready Stock (100%) + Minimal DP 20% PO
    const initialPaymentAmount = readyTotal + poDpAmount;

    return {
      totalCount,
      totalPrice,
      readyTotal,
      poTotal,
      hasPoItems,
      poDpAmount,
      poRemainingAmount,
      initialPaymentAmount,
    };
  };

  return (
    <CartContext.Provider
      value={{
        cartItems,
        isCartOpen,
        setIsCartOpen,
        addToCart,
        updateQuantity,
        removeFromCart,
        clearCart,
        cartSummary: calculateCartSummary(),
      }}
    >
      {children}
    </CartContext.Provider>
  );
}
