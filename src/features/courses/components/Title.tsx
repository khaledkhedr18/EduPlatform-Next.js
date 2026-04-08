interface TitleProps {
  coursesCount: number;
}

const Title = ({ coursesCount }: TitleProps) => {
  return (
    <div className="relative overflow-hidden rounded-3xl bg-linear-to-r from-cyan-600 via-sky-600 to-indigo-700 px-6 py-12 text-white shadow-xl md:px-10">
      <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-white/20 blur-2xl" />
      <div className="absolute -bottom-14 left-1/3 h-40 w-40 rounded-full bg-cyan-200/30 blur-3xl" />
      <p className="relative text-sm uppercase tracking-[0.3em] text-cyan-100">
        Course Catalog
      </p>
      <h1 className="relative mt-3 text-3xl font-black leading-tight md:text-5xl">
        Build Real Skills, One Course at a Time
      </h1>
      <p className="relative mt-4 max-w-2xl text-cyan-50">
        Explore {coursesCount} hands-on courses with practical lessons, expert
        instructors, and clear learning paths.
      </p>
    </div>
  );
};

export default Title;
