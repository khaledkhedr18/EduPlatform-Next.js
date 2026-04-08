import { Course } from "../types/course";

const BASE_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:3001";

export async function getCourseById(id: string): Promise<Course | null> {
  const res = await fetch(`${BASE_URL}/courses/${id}`);
  if (res.status === 404) return null;
  if (!res.ok) throw new Error("Failed to fetch course");
  return res.json();
}
