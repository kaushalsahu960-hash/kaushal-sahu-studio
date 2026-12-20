"use client";


import { useState } from "react";

type Client = "robot" | "metafab";
type Category = "posts" | "videos";

const metafabPosts = [
  {
    title: "Polycarbonate Sheet Campaign",
    image: "/portfolio/metafab-greenhouse-polycarbonate.webp",
  },
  {
    title: "Turbo Ventilator",
    image: "/portfolio/metafab-turbo-ventilator.webp",
  },
  {
    title: "Bubble Insulation Comparison",
    image: "/portfolio/metafab-bubble-insulation-comparison.webp",
  },
  {
    title: "Bubble Insulation Mat",
    image: "/portfolio/metafab-bubble-insulation-mat.webp",
  },
  {
    title: "Leak-Proof Roofing Campaign",
    image: "/portfolio/metafab-roofing-rain-comparison.webp",
  },
];
const metafabVideos = [
  { title: "METAFAB Video 1", video: "https://udweftejonpaezhvdpjh.supabase.co/storage/v1/object/public/studio-videos/metafab%20.mp4" },
  { title: "METAFAB Video 2", video: "/videos/metafab video 1.mp4" },
  { title: "METAFAB Video 3", video: "/videos/metafab video 2.mp4" },
  { title: "METAFAB Video 4", video: "/videos/metafab video 3.mp4" },
  { title: "METAFAB Video 5", video: "/videos/metafab video 4.mp4" },
  { title: "METAFAB Video 6", video: "/videos/metafab video 5.mp4" },
  { title: "METAFAB Video 7", video: "/videos/metafab video 6.mp4" },
  { title: "METAFAB Video 8", video: "/videos/metafab video 7.mp4" },
  { title: "METAFAB Video 9", video: "/videos/metafab video 8.mp4" },
];
export default function Portfolio() {
  const [client, setClient] = useState<Client>("robot");
  const [category, setCategory] = useState<Category>("posts");

  const projects = client === "metafab" && category === "posts"
    ? metafabPosts
    : [];
const videos = client === "metafab" && category === "videos"
  ? metafabVideos
  : [];

console.log("CLIENT:", client, "CATEGORY:", category, "VIDEOS:", videos.length);

return (
    <section id="work" className="bg-gray-50 px-6 py-24">
      <div className="mx-auto max-w-7xl">

        <div className="mb-12">
          <p className="text-sm font-semibold tracking-[0.25em] text-gray-500">
            OUR CLIENT WORK
          </p>
          <h2 className="mt-3 text-4xl font-bold md:text-5xl">
            Selected Projects.
          </h2>
          <p className="mt-4 text-gray-500">
            A collection of creative work made for our clients.
          </p>
        </div>

        <div className="mb-8 grid gap-4 sm:grid-cols-2">

          <button
            onClick={() => setClient("robot")}
            className={`rounded-2xl border p-6 text-left transition ${
              client === "robot"
                ? "border-black bg-black text-white"
                : "border-gray-200 bg-white text-gray-900"
            }`}
          >
            <p className="text-xs tracking-widest opacity-70">CLIENT 01</p>
            <h3 className="mt-2 text-xl font-bold">Robot Power Tools</h3>
            <p className="mt-2 text-sm opacity-70">View Client Projects</p>
          </button>

          <button
            onClick={() => setClient("metafab")}
            className={`rounded-2xl border p-6 text-left transition ${
              client === "metafab"
                ? "border-black bg-black text-white"
                : "border-gray-200 bg-white text-gray-900"
            }`}
          >
            <p className="text-xs tracking-widest opacity-70">CLIENT 02</p>
            <h3 className="mt-2 text-xl font-bold">
              METAFAB Building Solutions
            </h3>
            <p className="mt-2 text-sm opacity-70">View Client Projects</p>
          </button>

        </div>

        <div className="mb-10 flex gap-3">
          <button
            onClick={() => setCategory("posts")}
            className={`rounded-full px-7 py-3 text-sm font-semibold ${
              category === "posts"
                ? "bg-black text-white"
                : "border border-gray-300 bg-white text-gray-700"
            }`}
          >
            Posts
          </button>

          <button
            onClick={() => setCategory("videos")}
            className={`rounded-full px-7 py-3 text-sm font-semibold ${
              category === "videos"
                ? "bg-black text-white"
                : "border border-gray-300 bg-white text-gray-700"
            }`}
          >
            Videos
          </button>
        </div>

        
{category === "posts" ? (
  projects.length > 0 ? (
    <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
      {projects.map((project) => (
        <article
          key={project.title}
          className="overflow-hidden rounded-2xl bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
        >
          <img
            src={project.image}
            alt={project.title}
            className="h-[420px] w-full object-cover"
          />
          <div className="p-5">
            <p className="text-xs font-semibold tracking-widest text-gray-400">
              METAFAB · POST DESIGN
            </p>
            <h3 className="mt-2 text-lg font-bold">
              {project.title}
            </h3>
          </div>
        </article>
      ))}
    </div>
  ) : (
    <div className="rounded-2xl border border-dashed border-gray-300 bg-white px-6 py-20 text-center">
      <h3 className="text-2xl font-bold">Posts Coming Soon</h3>
      <p className="mx-auto mt-3 max-w-md text-gray-500">
        Projects will be added here.
      </p>
    </div>
  )
) : (
  videos.length > 0 ? (
    <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
      {videos.map((item) => (
        <article
          key={item.title}
          className="overflow-hidden rounded-2xl bg-white shadow-sm"
        >
          <video
            src={item.video}
            controls
            preload="metadata"
            playsInline
            className="w-full aspect-video bg-black object-contain"
          />
          <div className="p-5">
            <p className="text-xs font-semibold tracking-widest text-gray-400">
              METAFAB · AI VIDEO
            </p>
            <h3 className="mt-2 text-lg font-bold">
              {item.title}
            </h3>
          </div>
        </article>
      ))}
    </div>
  ) : (
    <div className="rounded-2xl border border-dashed border-gray-300 bg-white px-6 py-20 text-center">
      <h3 className="text-2xl font-bold">Videos Coming Soon</h3>
      <p className="mx-auto mt-3 max-w-md text-gray-500">
        Videos will be added here.
      </p>
    </div>
  )
)}
    </div>
  </section>
  );
}