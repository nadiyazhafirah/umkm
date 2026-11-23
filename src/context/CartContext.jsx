import { createContext, useState, useEffect } from "react";

// Langkah 1: Inisialisasi React Context untuk keranjang belanja multi-item
// eslint-disable-next-line react-refresh/only-export-components
export const CartContext = createContext(null);

const STORAGE_KEY = "shafina_cart";

// Langkah 2: Komponen Provider Keranjang Belanja dengan persistensi otomatis ke localStorage
export function CartProvider({ children }) {
  const [cartItems, setCartItems] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : [];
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

    setCartItems((prevItems) => {
      // Periksa apakah item dengan ID dan opsi varian/catatan yang sama sudah ada di keranjang
      const existingIndex = prevItems.findIndex(
        (item) =>
          item.id === product.id &&
          item.customNotes === (options.customNotes || "") &&
          item.colorVariant === (options.colorVariant || "") &&
          item.nameInitial === (options.nameInitial || "")
      );

      if (existingIndex > -1) {
        const updated = [...prevItems];
        updated[existingIndex].quantity += quantity;
        return updated;
      }

      return [
        ...prevItems,
        {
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
        },
      ];
    });

    setIsCartOpen(true);
  };

  // Langkah 2.3: Fungsi memperbarui kuantitas produk
  const updateQuantity = (itemId, newQuantity) => {
    if (newQuantity <= 0) {
      removeFromCart(itemId);
      return;
    }
    setCartItems((prev) =>
      prev.map((item) => (item.id === itemId ? { ...item, quantity: newQuantity } : item))
    );
  };

  // Langkah 2.4: Fungsi menghapus satu produk dari keranjang
  const removeFromCart = (itemId) => {
    setCartItems((prev) => prev.filter((item) => item.id !== itemId));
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
