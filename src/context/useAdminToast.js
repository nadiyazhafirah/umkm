import { useContext } from "react";
import { AdminToastContext } from "./AdminToastContext";

// Langkah 1: Hook untuk menampilkan toast dari halaman admin mana pun.
// Bila dipakai di luar provider, fungsi aman tanpa efek (tidak membuat aplikasi error).
export function useAdminToast() {
  const context = useContext(AdminToastContext);
  return context || { showToast: () => {}, hideToast: () => {} };
}
