export default function IdentitySection() {
  return (
    <section className="py-24 px-6">
      <h2 className="text-3xl font-bold text-center mb-10">
        Our Identity: The Core Pillars
      </h2>

      <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-6">
        <div className="bg-white/5 p-6 rounded-xl border border-white/10">
          <h3 className="font-semibold mb-2">Global Ecosystem</h3>
          <p className="text-gray-300">
            Direct access to Google Developer Experts, global campaigns like Cloud
            Study Jams, and a worldwide network.
          </p>
        </div>

        <div className="bg-white/5 p-6 rounded-xl border border-white/10">
          <h3 className="font-semibold mb-2">Branch-Agnostic Growth</h3>
          <p className="text-gray-300">
            A cross-disciplinary environment welcoming students from all departments.
          </p>
        </div>

        <div className="bg-white/5 p-6 rounded-xl border border-white/10">
          <h3 className="font-semibold mb-2">Open Access Learning</h3>
          <p className="text-gray-300">
            Strict no-fee policy for all workshops, hackathons, and certifications.
          </p>
        </div>
      </div>
    </section>
  );
}
