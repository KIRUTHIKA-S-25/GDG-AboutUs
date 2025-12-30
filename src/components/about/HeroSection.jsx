export default function HeroSection() {
  return (
    <section className="min-h-screen flex items-center justify-center text-center px-6">
      <div className="max-w-4xl">
        <h1 className="text-4xl md:text-6xl font-extrabold mb-6">
          Where Campus Curiosity <br />
          Meets <span className="text-pink-400">Global Innovation</span>
        </h1>

        <p className="text-gray-300 text-lg mb-4">
          GDG On Campus – CIT is a premier developer community at Coimbatore Institute
          of Technology. As part of a global network powered by Google, we are dedicated
          to transforming students into industry-ready innovators through hands-on
          technical exploration.
        </p>

        <p className="text-lg font-semibold">
          Your Launchpad to{" "}
          <span className="text-pink-400">Learn</span>,{" "}
          <span className="text-purple-400">Build</span>, and{" "}
          <span className="text-cyan-400">Grow</span>
        </p>
      </div>
    </section>
  );
}
