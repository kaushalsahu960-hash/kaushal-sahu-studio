
"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/app/lib/supabase";

type Client = {
  id: string;
  name: string;
  email: string | null;
  mobile_number: string | null;
  company_address: string | null;
  created_at: string;
};

export default function ClientsPage() {
  const [clients, setClients] = useState<Client[]>([]);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [mobile, setMobile] = useState("");
  const [address, setAddress] = useState("");
  const [saving, setSaving] = useState(false);
  const [deleting, setDeleting] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");

  async function loadClients() {
    setLoading(true);

    const { data, error } = await supabase
      .from("clients")
      .select("*")
      .order("created_at", { ascending: false });

    if (error) {
      setMessage(error.message);
    } else {
      setClients(data || []);
    }

    setLoading(false);
  }

  useEffect(() => {
    loadClients();
  }, []);

  async function addClient(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSaving(true);
    setMessage("");

    const { error } = await supabase.from("clients").insert({
      name: name.trim(),
      email: email.trim(),
      mobile_number: mobile.trim(),
      company_address: address.trim(),
    });

    if (error) {
      setMessage(error.message);
    } else {
      setName("");
      setEmail("");
      setMobile("");
      setAddress("");
      setMessage("Client added successfully.");
      await loadClients();
    }

    setSaving(false);
  }

  async function deleteClient(client: Client) {
    if (!window.confirm(`Delete ${client.name}?`)) return;

    setDeleting(client.id);
    setMessage("");

    const { error } = await supabase
      .from("clients")
      .delete()
      .eq("id", client.id);

    if (error) {
      setMessage(error.message);
    } else {
      setMessage("Client deleted successfully.");
      await loadClients();
    }

    setDeleting(null);
  }

  return (
    <main className="min-h-screen bg-gray-100 p-6 md:p-10">
      <div className="mx-auto max-w-5xl">
        <a href="/admin" className="text-sm text-gray-600">
          ← Back to Dashboard
        </a>

        <h1 className="mt-5 text-3xl font-bold">
          Clients Management
        </h1>
        <p className="mt-2 text-gray-500">
          Add and manage your studio clients.
        </p>

        <form
          onSubmit={addClient}
          className="mt-8 rounded-2xl bg-white p-6 shadow-sm"
        >
          <h2 className="text-xl font-semibold">Add New Client</h2>

          <label className="mt-5 block text-sm font-medium">
            Client Name
          </label>
          <input
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Enter client name"
            className="mt-2 w-full rounded-lg border p-3"
          />

          <label className="mt-5 block text-sm font-medium">
            Email Address
          </label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter email address"
            className="mt-2 w-full rounded-lg border p-3"
          />

          <label className="mt-5 block text-sm font-medium">
            Mobile Number
          </label>
          <input
            type="tel"
            value={mobile}
            onChange={(e) => setMobile(e.target.value)}
            placeholder="Enter mobile number"
            className="mt-2 w-full rounded-lg border p-3"
          />

          <label className="mt-5 block text-sm font-medium">
            Company Address
          </label>
          <textarea
            value={address}
            onChange={(e) => setAddress(e.target.value)}
            placeholder="Enter company address"
            rows={3}
            className="mt-2 w-full rounded-lg border p-3"
          />

          <button
            type="submit"
            disabled={saving}
            className="mt-5 rounded-lg bg-black px-6 py-3 font-semibold text-white disabled:opacity-50"
          >
            {saving ? "Saving..." : "Add Client"}
          </button>

          {message && (
            <p className="mt-3 text-sm text-gray-700">{message}</p>
          )}
        </form>

        <section className="mt-8 rounded-2xl bg-white p-6 shadow-sm">
          <h2 className="text-xl font-semibold">
            All Clients ({clients.length})
          </h2>

          {loading ? (
            <p className="mt-5 text-gray-500">Loading clients...</p>
          ) : clients.length === 0 ? (
            <p className="mt-5 text-gray-500">No clients added yet.</p>
          ) : (
            <div className="mt-5 space-y-4">
              {clients.map((client) => (
                <div
                  key={client.id}
                  className="rounded-lg border p-4"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="min-w-0">
                      <h3 className="font-semibold">{client.name}</h3>
                      <p className="mt-2 text-sm text-gray-600">
                        Email: {client.email || "Not provided"}
                      </p>
                      <p className="mt-1 text-sm text-gray-600">
                        Mobile: {client.mobile_number || "Not provided"}
                      </p>
                      <p className="mt-1 whitespace-pre-wrap text-sm text-gray-600">
                        Address: {client.company_address || "Not provided"}
                      </p>
                    </div>

                    <button
                      type="button"
                      disabled={deleting === client.id}
                      onClick={() => deleteClient(client)}
                      className="shrink-0 rounded-lg bg-red-600 px-4 py-2 text-sm font-semibold text-white disabled:opacity-50"
                    >
                      {deleting === client.id ? "Deleting..." : "Delete"}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>
    </main>
  );
}
