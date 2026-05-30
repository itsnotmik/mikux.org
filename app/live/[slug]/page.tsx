import { redirect } from "next/navigation";
import { projects } from "../../_data/projects";

export async function generateStaticParams() {
  return projects.filter((p) => p.service != null).map((p) => ({ slug: p.slug }));
}

export default async function LiveSlugRedirect({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  redirect(`/projects/${slug}`);
}
