import CourseCard from "@/features/courses/components/CourseCard";
import Title from "@/features/courses/components/Title";
import { getCourses } from "@/features/courses/services/getCourses";
import { Course } from "@/features/courses/types/course";
import { GetStaticProps } from "next";

interface CourseProps {
  courses: Course[];
}

const CoursesPage = ({ courses }: CourseProps) => {
  return (
    <section className="space-y-10">
      <Title coursesCount={courses.length} />

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
        {courses.map((course) => (
          <CourseCard key={course.id} course={course} />
        ))}
      </div>
    </section>
  );
};

export const getStaticProps: GetStaticProps<{
  courses: Course[];
}> = async () => {
  const courses = await getCourses();
  return {
    props: { courses },
    revalidate: 60,
  };
};

export default CoursesPage;
