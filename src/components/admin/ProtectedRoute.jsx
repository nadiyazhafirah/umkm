import { useEffect, useState } from "react";
import { Navigate, useLocation } from "react-router-dom";
import { Loader2 } from "lucide-react";
import { supabase } from "../../lib/supabase/client";
import { isEmailAllowed, signOutAdmin } from "../../lib/supabase/auth";

// Langkah 1: Komponen wrapper proteksi rute untuk memastikan hanya pengelola resmi yang dapat mengakses dashboard admin
export default function ProtectedRoute({ children }) {
  const [isLoading, setIsLoading] = useState(true);
  const [isAuthorized, setIsAuthorized] = useState(false);
  const [denialReason, setDenialReason] = useState("");
  const location = useLocation();

  useEffect(() => {
    let isMounted = true;

    // Langkah 2: Fungsi verifikasi status sesi login dan pencocokan whitelist email pengelola
    async function verifyAdminSession() {
      try {
        const { data, error } = await supabase.auth.getSession();

        if (error) {
          throw error;
        }

        const currentSession = data?.session;

        // Langkah 2.1: Jika belum login, tandai tidak terotorisasi
        if (!currentSession || !currentSession.user) {
          if (isMounted) {
            setIsAuthorized(false);
            setIsLoading(false);
          }
          return;
        }

        const userEmail = currentSession.user.email;

        // Langkah 2.2: Periksa apakah email ada di whitelist
        if (!isEmailAllowed(userEmail)) {
          console.warn("[ProtectedRoute] Akses ditolak: Email tidak terdaftar di whitelist:", userEmail);
          // Batalkan sesi yang tidak berhak demi keamanan
          await signOutAdmin();
          if (isMounted) {
            setDenialReason("unauthorized_email");
            setIsAuthorized(false);
            setIsLoading(false);
          }
          return;
        }

        // Langkah 2.3: Akun valid dan terdaftar di whitelist pengelola
        if (isMounted) {
          setIsAuthorized(true);
          setIsLoading(false);
        }
      } catch (error) {
        console.error("[ProtectedRoute] Terjadi kendala saat verifikasi sesi:", {
          errorMessage: error?.message,
          errorStack: error?.stack,
        });
        if (isMounted) {
          setIsAuthorized(false);
          setIsLoading(false);
        }
      }
    }

    verifyAdminSession();

    // Langkah 3: Berlangganan perubahan status autentikasi Supabase secara real-time
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange(async (_event, session) => {
      if (!session || !session.user) {
        if (isMounted) {
          setIsAuthorized(false);
          setIsLoading(false);
        }
      } else if (!isEmailAllowed(session.user.email)) {
        console.warn("[ProtectedRoute] Sesi ditolak karena email di luar whitelist:", session.user.email);
        await signOutAdmin();
        if (isMounted) {
          setDenialReason("unauthorized_email");
          setIsAuthorized(false);
          setIsLoading(false);
        }
      } else {
        if (isMounted) {
          setIsAuthorized(true);
          setIsLoading(false);
        }
      }
    });

    return () => {
      isMounted = false;
      subscription.unsubscribe();
    };
  }, []);

  // Langkah 4: Tampilkan shimmer loading lembut saat sesi sedang diverifikasi
  if (isLoading) {
    return (
      <main className="min-h-screen bg-[#FFF9F5] flex flex-col items-center justify-center p-4">
        <div className="flex flex-col items-center gap-3">
          <Loader2 className="w-8 h-8 text-[#E89BA7] animate-spin" />
          <p className="text-sm font-medium text-[#75676B]">
            Memverifikasi hak akses pengelola...
          </p>
        </div>
      </main>
    );
  }

  // Langkah 5: Jika tidak terotorisasi, arahkan ke halaman login admin dengan state konteks
  if (!isAuthorized) {
    return (
      <Navigate
        to="/admin/login"
        state={{
          from: location,
          reason: denialReason || "unauthenticated",
        }}
        replace
      />
    );
  }

  // Langkah 6: Jika terotorisasi, render tampilan komponen anak
  return children;
}
