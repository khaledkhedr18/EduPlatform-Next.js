import Link from "next/link";
import { useRouter } from "next/router";
import { useState } from "react";

export default function Header() {
  const router = useRouter();
  const [isOpen, setIsOpen] = useState(false);

  const isLoggedIn = false;

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "Courses", path: "/courses" },
    { name: "Dashboard", path: "/dashboard" },
  ];

  const isActive = (path: string) => router.pathname === path;

  return (
    <header className="bg-white shadow-md sticky top-0 z-50">
      <div className="custom-container py-3 flex items-center justify-between">
        <Link href="/" className="text-xl font-bold text-blue-600">
          EduPlatform
        </Link>

        <nav className="hidden md:flex items-center gap-6">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              href={link.path}
              className={`font-medium transition ${
                isActive(link.path)
                  ? "text-blue-600"
                  : "text-gray-600 hover:text-blue-600"
              }`}
            >
              {link.name}
            </Link>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-4">
          {isLoggedIn ? (
            <div className="flex items-center gap-3">
              <span className="text-gray-700">Ahmed</span>
              <button className="bg-gray-200 px-3 py-1 rounded">Logout</button>
            </div>
          ) : (
            <>
              <Link
                href="/auth/login"
                className="text-gray-600 hover:text-blue-600"
              >
                Login
              </Link>
              <Link
                href="/auth/register"
                className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
              >
                Register
              </Link>
            </>
          )}
        </div>

        {/* Mobile Button */}
        <button
          className="md:hidden text-2xl text-black"
          onClick={() => setIsOpen(!isOpen)}
        >
          ☰
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white border-t px-4 py-4 space-y-4">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              href={link.path}
              className={`block ${
                isActive(link.path) ? "text-blue-600" : "text-gray-600"
              }`}
              onClick={() => setIsOpen(false)}
            >
              {link.name}
            </Link>
          ))}

          <div className="border-t pt-4">
            {isLoggedIn ? (
              <button className="w-full bg-gray-200 py-2 rounded">
                Logout
              </button>
            ) : (
              <>
                <Link href="/auth/login" className="block mb-2 text-gray-600">
                  Login
                </Link>
                <Link
                  href="/auth/register"
                  className="block bg-blue-600 text-white py-2 rounded text-center"
                >
                  Register
                </Link>
              </>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
