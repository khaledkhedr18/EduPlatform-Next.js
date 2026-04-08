import Link from "next/link";

export default function Home() {
  return (
    <div className="p-10">
      <h1 className="text-3xl font-bold">Courses Platform</h1>

      <Link href="/courses" className="text-blue-500 mt-4 inline-block">
        Browse Courses
      </Link>
    </div>
  );
}
