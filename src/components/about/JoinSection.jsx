export default function JoinSection() {
  return (
    <section className="py-24 text-center px-6">
      <h2 className="text-3xl font-bold mb-4">Ready to build the future?</h2>
      <p className="text-gray-300 mb-8">
        Join a community of builders, thinkers, and innovators.
      </p>

      <div className="flex justify-center gap-4 flex-wrap">
        <button className="px-6 py-3 rounded-full bg-green-500 hover:bg-green-600">
          WhatsApp
        </button>
        <button className="px-6 py-3 rounded-full bg-blue-500 hover:bg-blue-600">
          LinkedIn
        </button>
        <button className="px-6 py-3 rounded-full bg-pink-500 hover:bg-pink-600">
          Instagram
        </button>
      </div>
    </section>
  );
}
