export default function Write() {
  return (
    <main className="px-10 py-10 max-w-3xl mx-auto">
      <h1 className="text-3xl font-bold mb-6">Writing Hub</h1>

      <div className="bg-beige p-6 rounded-2xl shadow-sm flex flex-col gap-4">
        <input placeholder="Title" className="p-3 rounded-lg border" />
        <input placeholder="Description" className="p-3 rounded-lg border" />

        <div className="flex gap-4">
          <select className="p-3 rounded-lg border w-full">
            <option>Language</option>
            <option>English</option>
            <option>Hindi</option>
            <option>Telugu</option>
          </select>

          <select className="p-3 rounded-lg border w-full">
            <option>Genre</option>
            <option>Fiction</option>
            <option>Poetry</option>
            <option>Article</option>
          </select>
        </div>

        <textarea
          placeholder="Start writing here..."
          rows="10"
          className="p-3 rounded-lg border"
        ></textarea>

        <button className="bg-sage text-white py-3 rounded-xl">
          Publish
        </button>
      </div>
    </main>
  )
}
