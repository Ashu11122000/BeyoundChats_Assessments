export default function ArticleCard({ article, onSelect }) {
  return (
    <div
      onClick={() => onSelect(article)}
      className="p-4 bg-white rounded-2xl shadow-md hover:shadow-lg cursor-pointer transition"
    >
      <h2 className="text-xl font-semibold mb-2">{article.title}</h2>
      <p className="text-sm text-gray-600 line-clamp-3">
        {article.content?.slice(0, 120)}...
      </p>
      <span className="text-xs text-blue-500 mt-2 inline-block">
        Click to read more
      </span>
    </div>
  );
}
