export default function LeadershipSection() {
  return (
    <section className="py-24 px-6">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12">
        <div>
          <h2 className="text-3xl font-bold mb-4">The Leadership Vision</h2>
          <p className="text-gray-300">
            At the heart of our chapter is a structured leadership model designed
            for maximum impact. We act as the professional bridge between the Google
            Developer Groups global program and the Coimbatore Institute of Technology
            student body.
          </p>
        </div>

        <div className="bg-white/5 border border-white/10 p-6 rounded-xl">
          <h3 className="text-2xl font-semibold mb-2">The Campus Lead</h3>
          <p className="mb-2">
            <strong>Campus Lead:</strong> Raj Kishore S (M.Sc Software Systems)
          </p>
          <p className="text-gray-300">
            Responsible for strategic direction, ensuring alignment with global
            standards, and overseeing the performance of our 33-member Board.
          </p>
        </div>
      </div>
    </section>
  );
}
