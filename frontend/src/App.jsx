import { useEffect, useState, useMemo, useCallback, Suspense, lazy } from "react";
import axios from "axios";
import ArticleCard from "./components/ArticleCard";

const ArticleModal = lazy(() => import("./components/ArticleModal"));

export default function App() {
  const [articles, setArticles] = useState([]);
  const [selected, setSelected] = useState(null);
  const [search, setSearch] = useState("");

  useEffect(() => {
    axios.get("http://localhost:5000/articles")
      .then(res => setArticles(res.data))
      .catch(() => console.log("Fetch error"));
  }, []);

  const filtered = useMemo(() => {
    return articles.filter(a =>
      a.title.toLowerCase().includes(search.toLowerCase())
    );
  }, [articles, search]);

  const handleSelect = useCallback((article) => {
    setSelected(article);
  }, []);

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="p-4 bg-white shadow-sm sticky top-0">
        <h1 className="text-3xl font-bold">BeyondChats Articles</h1>
        <input
          placeholder="Search by title..."
          className="border p-2 mt-3 w-full max-w-md rounded-lg"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </header>

      <main className="p-5 grid gap-4 grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
        {filtered.length === 0 && <p className="text-gray-500">No articles found</p>}
        {filtered.map(a => (
          <ArticleCard key={a.id} article={a} onSelect={handleSelect} />
        ))}
      </main>

      <Suspense fallback={<div className="p-5">Loading...</div>}>
        <ArticleModal article={selected} onClose={() => setSelected(null)} />
      </Suspense>
    </div>
  );
}
