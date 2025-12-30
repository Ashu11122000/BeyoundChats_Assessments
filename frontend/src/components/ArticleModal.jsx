export default function ArticleModal({ article, onClose }) {
  if (!article) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex justify-center items-center p-3">
      <div className="bg-white w-full max-w-2xl rounded-2xl shadow-xl p-5 relative">
        <button
          onClick={onClose}
          className="absolute top-3 right-3 text-gray-500 hover:text-black"
        >
          ✕
        </button>

        <h2 className="text-2xl font-bold mb-3">{article.title}</h2>
        <div className="text-base text-gray-800 whitespace-pre-line max-h-[70vh] overflow-y-auto pr-2">
          {article.content}
        </div>

        <div className="mt-4 text-xs text-gray-500">
          ID: {article.id} | Added on: {new Date(article.created_at).toLocaleString()}
        </div>
      </div>
    </div>
  );
}
