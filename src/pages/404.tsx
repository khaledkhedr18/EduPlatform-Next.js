import type { NextPage } from "next";
import Link from "next/link";

const NotFoundPage: NextPage & { noLayout?: boolean } = () => {
  return (
    <main className="min-h-screen bg-slate-950 text-white">
      <section className="mx-auto flex min-h-screen max-w-4xl flex-col items-center justify-center px-6 text-center">
        <p className="text-sm font-semibold uppercase tracking-[0.3em] text-cyan-300">
          Error 404
        </p>
        <h1 className="mt-4 text-4xl font-black md:text-6xl">Page Not Found</h1>
        <p className="mt-4 max-w-xl text-slate-300">
          The page you are trying to reach does not exist or may have been
          moved.
        </p>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <Link
            href="/"
            className="rounded-lg bg-cyan-500 px-6 py-3 font-semibold text-slate-950 transition hover:bg-cyan-400"
          >
            Go Home
          </Link>
          <Link
            href="/courses"
            className="rounded-lg border border-slate-700 px-6 py-3 font-semibold text-slate-200 transition hover:border-cyan-300 hover:text-cyan-200"
          >
            Browse Courses
          </Link>
        </div>
      </section>
    </main>
  );
};

NotFoundPage.noLayout = true;

export default NotFoundPage;
