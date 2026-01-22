import BookCard from "@/components/BookCard"

export default function Library() {
  return (
    <main className="px-10 py-10">
      <h1 className="text-3xl font-bold mb-6">Library</h1>

      {/* Filters */}
      <div className="flex flex-wrap gap-4 mb-8">
        <select className="p-2 rounded-lg border">
          <option>Language</option>
          <option>English</option>
          <option>Hindi</option>
          <option>Telugu</option>
        </select>

        <select className="p-2 rounded-lg border">
          <option>Genre</option>
          <option>Fiction</option>
          <option>Poetry</option>
          <option>Non-fiction</option>
          <option>Fantasy</option>
        </select>

        <select className="p-2 rounded-lg border">
          <option>Sort By</option>
          <option>Newest</option>
          <option>Popular</option>
        </select>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <BookCard />
        <BookCard />
        <BookCard />
        <BookCard />
      </div>
    </main>
  )
}
