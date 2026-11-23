import { useContext } from "react";
import { CartContext } from "./CartContext";

// Langkah 1: Hook kustom untuk mengakses state dan aksi keranjang belanja di seluruh komponen
export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart harus digunakan di dalam CartProvider.");
  }
  return context;
}
