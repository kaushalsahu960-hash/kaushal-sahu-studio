
"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/app/lib/supabase";

type Client = {
  id: string;
  name: string;
};

type Project = {
  id: string;
  client_id: string;
  title: string;
  description: string | null;
  media_type: string;
  status: string;
  created_at: string;
};

export default function ProjectsPage() {
  const [clients, setClients] = useState<Client[]>([]);
  const [projects, setProjects] = useState<Project[]>([]);
  const [clientId, setClientId] = useState("");
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [mediaType, setMediaType] = useState("image");
  const [status, setStatus] = useState("draft");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");

  async function loadData() {
    setLoading(true);

    const [clientResult, projectResult] = await Promise.all([
      supabase.from("clients").select("id, name").order("name"),
      supabase.from("projects").select("*").order("created_at", {
        ascending: false,
      }),
    ]);

    if (clientResult.error) setMessage(clientResult.error.message);
    else setClients(clientResult.data || []);

    if (projectResult.error) setMessage(projectResult.error.message);
    else setProjects(projectResult.data || []);

    setLoading(false);
  }

  useEffect(() => {
    loadData();
  }, []);

  async function addProject(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSaving(true);
    setMessage("");

    const { error } = await supabase.from("projects").insert({
  client_id: clientId,
  title: title.trim(),
  description: description.trim(),
  media_type: mediaType,
  storage_path: "",
  status,
});

    if (error) {
      setMessage(error.message);
    } else {
      setTitle("");
      setDescription("");
      setMessage("Project added successfully.");
      await loadData();
    }

    setSaving(false);
  }

  async function deleteProject(project: Project) {
    if (!window.confirm(`Delete "${project.title}"?`)) return;

    const { error } = await supabase
      .from("projects")
      .delete()
      .eq("id", project.id);

    if (error) setMessage(error.message);
    else {
      setMessage("Project deleted successfully.");
      await loadData();
    }
  }

  return (
    <main className="min-h-screen bg-gray-100 p-6 md:p-10">
      <div className="mx-auto max-w-5xl">
        <a href="/admin" className="text-sm text-gray-600">
          ← Back to Dashboard
        </a>

        <h1 className="mt-5 text-3xl font-bold">Projects Management</h1>
        <p className="mt-2 text-gray-500">
          Create and manage client projects.
        </p>

        <form
          onSubmit={addProject}
          className="mt-8 space-y-4 rounded-2xl bg-white p-6 shadow-sm"
        >
          <h2 className="text-xl font-semibold">Add New Project</h2>

          <label className="block text-sm font-medium">Select Client</label>
          <select
            required
            value={clientId}
            onChange={(e) => setClientId(e.target.value)}
            className="w-full rounded-lg border p-3"
          >
            <option value="">Choose a client</option>
            {clients.map((client) => (
              <option key={client.id} value={client.id}>
                {client.name}
              </option>
            ))}
          </select>

          <label className="block text-sm font-medium">Project Title</label>
          <input
            required
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Enter project title"
            className="w-full rounded-lg border p-3"
          />

          <label className="block text-sm font-medium">Description</label>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Project details"
            rows={3}
            className="w-full rounded-lg border p-3"
          />

          <label className="block text-sm font-medium">Media Type</label>
          <select
            value={mediaType}
            onChange={(e) => setMediaType(e.target.value)}
            className="w-full rounded-lg border p-3"
          >
            <option value="image">Post / Poster</option>
            <option value="video">Video</option>
            <option value="other">Other</option>
          </select>

          <label className="block text-sm font-medium">Status</label>
          <select
            value={status}
            onChange={(e) => setStatus(e.target.value)}
            className="w-full rounded-lg border p-3"
          >
            <option value="draft">Draft</option>
            <option value="in_progress">In Progress</option>
            <option value="published">Published</option>
          </select>

          <button
            disabled={saving || clients.length === 0}
            className="rounded-lg bg-black px-6 py-3 font-semibold text-white disabled:opacity-50"
          >
            {saving ? "Saving..." : "Add Project"}
          </button>

          {message && <p className="text-sm text-gray-700">{message}</p>}
        </form>

        <section className="mt-8 rounded-2xl bg-white p-6 shadow-sm">
          <h2 className="text-xl font-semibold">
            All Projects ({projects.length})
          </h2>

          {loading ? (
            <p className="mt-4 text-gray-500">Loading projects...</p>
          ) : projects.length === 0 ? (
            <p className="mt-4 text-gray-500">No projects added yet.</p>
          ) : (
            <div className="mt-5 space-y-4">
              {projects.map((project) => {
                const client = clients.find(
                  (item) => item.id === project.client_id
                );

                return (
                  <div
                    key={project.id}
                    className="flex items-start justify-between gap-4 rounded-lg border p-4"
                  >
                    <div>
                      <h3 className="font-semibold">{project.title}</h3>
                      <p className="mt-1 text-sm text-gray-500">
                        Client: {client?.name || "Unknown"}
                      </p>
                      <p className="mt-1 text-sm text-gray-500">
                        Type: {project.media_type} · Status: {project.status}
                      </p>
                      <p className="mt-2 text-sm text-gray-600">
                        {project.description}
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => deleteProject(project)}
                      className="rounded-lg bg-red-600 px-4 py-2 text-sm font-semibold text-white"
                    >
                      Delete
                    </button>
                  </div>
                );
              })}
            </div>
          )}
        </section>
      </div>
    </main>
  );
}
