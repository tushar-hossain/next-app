import Link from "next/link";
import React from "react";

const getPosts = async () => {
  const res = await fetch("https://jsonplaceholder.typicode.com/posts").then(
    (res) => res.json()
  );
  return res;
};

export const metadata = {
  title: "All Posts",
  description: "Generated All posts api",
};

export default async function Posts() {
  const posts = await getPosts();

  return (
    <div>
      <h1 className="mt-6">All Posts: {posts.length}</h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {posts?.map((post) => {
          return (
            <div key={post.id} className="bg-amber-200 p-2 rounded-lg">
              <h1 className="text-xl">{post.title}</h1>
              <p className="mt-3 mb-3">{post.body.slice(0, 100)}...</p>
              <Link
                href={`/posts/${post.id}`}
                className="bg-green-500 px-3 py-2 text-white rounded-lg"
              >
                Posts Details
              </Link>
            </div>
          );
        })}
      </div>
    </div>
  );
}
