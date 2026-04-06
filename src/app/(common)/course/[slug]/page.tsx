import CourseDetailPage from "@/Components/CourseDetales/courseDetales";

export default function CourseSlugPage({ params }: { params: { slug: string } }) {
  return <CourseDetailPage params={params} />;
}
