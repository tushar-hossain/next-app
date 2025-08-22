import React from "react";

const getSinglePost = async (id) => {
  const res = await fetch(`https://jsonplaceholder.typicode.com/posts/${id}`);
  const data = res.json();
  return data;
};

export async function generateMetadata({ params }) {
  const { id } = await params;

  // fetch post information
  const post = await getSinglePost(id);

  return {
    title: post.title,
    description: post.description,
  };
}

export default async function PostsDetails({ params }) {
  const { id } = await params;

  const posts = await getSinglePost(id);

  return (
    <div>
      <h1>Posts Details</h1>
      <div className="border-2 p-3 mt-3">
        <h1 className="mb-2 mt-2 font-bold text-2xl">{posts.title}</h1>
        <p>{posts.body}</p>
      </div>
    </div>
  );
}
