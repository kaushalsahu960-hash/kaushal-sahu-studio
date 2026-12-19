import Portfolio from "./components/Portfolio";
export default function Home() {
  return (
    <main className="min-h-screen bg-white text-gray-900">
      <header className="flex items-center justify-between border-b px-8 py-5">
        <a href="#home" className="flex items-center">
  <img
    src="/logo.jpg"
    alt="Kaushal Sahu Studio"
    className="h-12 w-48 object-contain"
  />
</a>

        <nav className="hidden gap-8 md:flex">
          <a href="#home">Home</a>
          <a href="#services">Services</a>
          <a href="#work">Portfolio</a>
          <a href="#contact">Contact</a>
        </nav>

        <a
          href="#contact"
          className="rounded-full bg-black px-5 py-3 text-white"
        >
          Let's Talk
        </a>
      </header>

      <section
        id="home"
        className="mx-auto max-w-6xl px-8 py-32 text-center"
      >
        <p className="mb-6 text-sm font-semibold tracking-[0.3em] text-gray-500">
          CREATIVE DESIGN • AI VIDEO • MOTION
        </p>

        <h2 className="text-5xl font-bold leading-tight md:text-7xl">
          Ideas Into
          <span className="block text-gray-400">Visual Stories.</span>
        </h2>

        <p className="mx-auto mt-8 max-w-2xl text-lg text-gray-500">
          We create powerful designs, cinematic AI videos and
          creative digital experiences for modern brands.
        </p>

        <a
          href="#work"
          className="mt-10 inline-block rounded-full bg-black px-8 py-4 text-white"
        >
          Explore Our Work →
        </a>
      </section>

      <section id="services" className="bg-gray-950 px-8 py-24 text-white">
        <div className="mx-auto max-w-6xl">
          <h2 className="text-4xl font-bold">What We Create</h2>

          <div className="mt-12 grid gap-8 md:grid-cols-3">
            {[
              "Graphic Design",
              "AI Video Production",
              "Motion Graphics",
              "Brand Identity",
              "Social Media Creatives",
              "Product Advertising",
            ].map((service) => (
              <div key={service} className="border-t border-gray-700 py-6">
                <h3 className="text-xl font-semibold">{service}</h3>
                <p className="mt-3 text-gray-400">
                  Creative solutions designed to make brands stand out.
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      

<Portfolio />


      <section id="contact" className="bg-gray-100 px-8 py-24 text-center">
        <h2 className="text-4xl font-bold">Have a Project in Mind?</h2>
        <p className="mt-5 text-gray-600">
          Let's create something remarkable together.
        </p>
        <a
          href="mailto:hello@kaushalsahustudio.com"
          className="mt-8 inline-block rounded-full bg-black px-8 py-4 text-white"
        >
          Contact Us
        </a>
      </section>

      <footer className="border-t px-8 py-8 text-center text-sm text-gray-500">
        © 2026 Kaushal Sahu Studio. All rights reserved.
      </footer>
    </main>
  );
}
