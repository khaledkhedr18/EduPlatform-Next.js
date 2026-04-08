import type { NextPage } from "next";
import Link from "next/link";

const ServerErrorPage: NextPage & { noLayout?: boolean } = () => {
  return (
    <main className="min-h-screen bg-slate-950 text-white">
      <section className="mx-auto flex min-h-screen max-w-4xl flex-col items-center justify-center px-6 text-center">
        <p className="text-sm font-semibold uppercase tracking-[0.3em] text-rose-300">
          Error 500
        </p>
        <h1 className="mt-4 text-4xl font-black md:text-6xl">
          Something Went Wrong
        </h1>
        <p className="mt-4 max-w-xl text-slate-300">
          An unexpected server error happened. Please try again, or go back to a
          safe page.
        </p>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <Link
            href="/"
            className="rounded-lg bg-rose-500 px-6 py-3 font-semibold text-white transition hover:bg-rose-400"
          >
            Return Home
          </Link>
          <Link
            href="/courses"
            className="rounded-lg border border-slate-700 px-6 py-3 font-semibold text-slate-200 transition hover:border-rose-300 hover:text-rose-200"
          >
            Open Courses
          </Link>
        </div>
      </section>
    </main>
  );
};

ServerErrorPage.noLayout = true;

export default ServerErrorPage;
