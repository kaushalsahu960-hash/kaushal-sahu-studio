
"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "@/app/lib/supabase";

export default function AdminDashboard() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [checking, setChecking] = useState(true);

  useEffect(() => {
    async function checkAdmin() {
      const { data: { user }, error } = await supabase.auth.getUser();

      if (error || !user) {
        router.replace("/admin/login");
        return;
      }

      const { data: admin, error: adminError } = await supabase
        .from("admins")
        .select("user_id")
        .eq("user_id", user.id)
        .maybeSingle();

      if (adminError || !admin) {
        await supabase.auth.signOut();
        router.replace("/admin/login");
        return;
      }

      setEmail(user.email || "");
      setChecking(false);
    }

    checkAdmin();
  }, [router]);

  async function handleLogout() {
    await supabase.auth.signOut();
    router.replace("/admin/login");
  }

  if (checking) {
    return (
      <main className="min-h-screen flex items-center justify-center">
        Checking admin access...
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-gray-100 p-6 md:p-10">
      <div className="max-w-6xl mx-auto">
        <header className="flex flex-wrap justify-between items-center gap-4 mb-10">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">
              Admin Dashboard
            </h1>
            <p className="text-gray-500 mt-2">
              Welcome to Kaushal Sahu Studio
            </p>
            <p className="text-sm text-gray-500 mt-1">{email}</p>
          </div>

          <button
            onClick={handleLogout}
            className="bg-black text-white px-6 py-3 rounded-lg"
          >
            Sign Out
          </button>
        </header>

        <section className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
  <button
    onClick={() => router.push("/admin/clients")}
    className="bg-white p-7 rounded-2xl shadow-sm text-left hover:shadow-md transition"
  >
    <h2 className="font-semibold text-lg">Clients</h2>
    <p className="text-gray-500 mt-2">Manage your clients</p>
    <p className="mt-4 text-sm font-semibold">Open Clients →</p>
  </button>

  <button
    onClick={() => router.push("/admin/projects")}
    className="bg-white p-7 rounded-2xl shadow-sm text-left hover:shadow-md transition"
  >
    <h2 className="font-semibold text-lg">Projects</h2>
    <p className="text-gray-500 mt-2">Manage posters and videos</p>
    <p className="mt-4 text-sm font-semibold">Open Projects →</p>
  </button>

  <div className="bg-white p-7 rounded-2xl shadow-sm">
    <h2 className="font-semibold text-lg">Media Library</h2>
    <p className="text-gray-500 mt-2">Manage your uploaded files</p>
  </div>
</section>
        <section className="bg-white rounded-2xl p-8 mt-8 shadow-sm">
          <h2 className="text-xl font-bold">Your Workspace</h2>
          <p className="text-gray-500 mt-2">
            Your admin workspace is ready. Client and project management
            features will be added next.
          </p>
        </section>
      </div>
    </main>
  );
}
