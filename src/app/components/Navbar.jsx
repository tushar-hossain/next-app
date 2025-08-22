"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import React from "react";

const Navbar = () => {
  const pathname = usePathname();

  if (!pathname.includes("dashboard")) {
    return (
      <div>
        <nav className="flex justify-center bg-amber-200 text-black py-5">
          <ul className="flex gap-5">
            <li>
              <Link className="hover:bg-gray-50 p-2 rounded-lg" href={"/"}>
                Home
              </Link>
            </li>
            <li>
              <Link className="hover:bg-gray-50 p-2 rounded-lg" href={"/about"}>
                About
              </Link>
            </li>
            <li>
              <Link
                className="hover:bg-gray-50 p-2 rounded-lg"
                href={"/services"}
              >
                Services
              </Link>
            </li>
            <li>
              <Link className="hover:bg-gray-50 p-2 rounded-lg" href={"/posts"}>
                Posts
              </Link>
            </li>
            <li>
              <Link className="hover:bg-gray-50 p-2 rounded-lg" href={"/meals"}>
                Meals
              </Link>
            </li>
          </ul>
        </nav>
      </div>
    );
  } else {
    return <></>;
  }
};

export default Navbar;
