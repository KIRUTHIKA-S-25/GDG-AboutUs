const boards = [
  "Emerging Tech",
  "Development",
  "Design & UX",
  "Events & Outreach",
  "Social Media",
  "Finance & Mgmt",
  "Women in Tech",
];

export default function BoardsSection() {
  return (
    <section className="py-28 text-center">
      <h2 className="text-3xl font-bold mb-6">
        The "Engine Room": Our Specialized Boards
      </h2>

      <p className="text-gray-300 max-w-3xl mx-auto mb-12">
        We operate through seven specialized functional units, ensuring professional
        handling of every aspect of our community.
      </p>

      <div className="flex flex-wrap justify-center gap-6 max-w-4xl mx-auto">
        {boards.map((board) => (
          <div
            key={board}
            className="w-40 h-40 rounded-full bg-white/10 border border-white/20 flex items-center justify-center text-center text-sm hover:scale-105 transition"
          >
            {board}
          </div>
        ))}
      </div>
    </section>
  );
}
