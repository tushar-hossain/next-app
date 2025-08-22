import Link from "next/link";
import React from "react";

const NotFound = () => {
  return (
    <div>
      <h1>404 page not found</h1>
      <Link href="/">Go Home</Link>
    </div>
  );
};

export default NotFound;
