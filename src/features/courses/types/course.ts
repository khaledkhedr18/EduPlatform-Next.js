export type CourseLevel = "Beginner" | "Intermediate" | "Advanced";

export interface Course {
  id: number;
  title: string;
  description: string;
  instructor: string;
  durationHours: number;
  level: CourseLevel;
  price: number;
  rating: number;
  image: string;
  tags: string[];
}
