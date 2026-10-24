import { Suspense } from "react";
import { client } from "../utils/sanity";

// 1. Komponen terpisah khusus untuk narik data
async function PostList() {
  const posts = await client.fetch(`*[_type == "post"]{ 
    _id, 
    title, 
    "slug": slug.current 
  }`);

  if (posts.length === 0) {
    return <p className="text-gray-500">Belum ada artikel.</p>;
  }

  return (
    <ul className="list-disc pl-5 space-y-2">
      {posts.map((post: any) => (
        <li key={post._id} className="text-lg text-gray-700 hover:text-green-600 cursor-pointer">
          {post.title}
        </li>
      ))}
    </ul>
  );
}

// 2. Komponen halaman utama (tidak perlu async)
export default function Home() {
  return (
    <main className="p-10 max-w-4xl mx-auto font-sans">
      <h1 className="text-4xl font-bold text-green-700 mb-8">Ristek</h1>
      
      <div className="bg-white p-6 rounded-lg shadow-md border border-gray-100">
        <h2 className="text-2xl font-semibold mb-4">Pojok Dakwah Terbaru</h2>
        
        {/* Suspense mencegah error blocking */}
        <Suspense fallback={<p className="text-gray-500 animate-pulse">Memuat artikel...</p>}>
          <PostList />
        </Suspense>
      </div>
    </main>
  );
}