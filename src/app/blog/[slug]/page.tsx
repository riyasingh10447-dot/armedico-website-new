import Footer from "@/components/Footer";
import Link from "next/link";

async function getArticleBySlug(slug: string) {
  try {
    const res = await fetch(
      `${process.env.NEXT_PUBLIC_BACKEND_URL}/article/${slug}`,
      {
        cache: "no-store",
      }
    );

    if (!res.ok) {
      return null;
    }

    return res.json();
  } catch (error) {
    console.error("Error fetching article:", error);
    return null;
  }
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  const article = await getArticleBySlug(slug);

  if (!article) {
    return {
      title: "Article Not Found",
      description: "Article not found",
    };
  }

  return {
    title: article.title,

    description:
      article.metaDescription ||
      article.body?.replace(/<[^>]*>/g, "").slice(0, 150) ||
      "Blog article",

    openGraph: {
      title: article.title,

      description:
        article.metaDescription ||
        article.body?.replace(/<[^>]*>/g, "").slice(0, 150) ||
        "Blog article",

      images: article.imageUrl ? [article.imageUrl] : [],
    },
  };
}

export default async function Page({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  const article = await getArticleBySlug(slug);

  if (!article) {
    return (
      <>
        <div className="min-h-screen flex flex-col items-center justify-center px-6 text-center">
          <h1 className="text-5xl font-bold text-red-500 mb-4">
            Article Not Found
          </h1>

          <p className="text-gray-600 text-lg mb-8">
            The article you are looking for does not exist.
          </p>

          <Link
            href="/blog"
            className="px-6 py-3 bg-teal-600 text-white rounded-xl hover:bg-teal-700 transition"
          >
            Back to Blog
          </Link>
        </div>

        <Footer />
      </>
    );
  }

  return (
    <>
      <section className="bg-[#f8fafc] min-h-screen py-16">
        <div className="max-w-5xl mx-auto px-6">

          {/* FEATURE IMAGE */}
          {article.imageUrl && (
            <div className="overflow-hidden rounded-3xl shadow-2xl mb-12">
              <img
                src={article.imageUrl}
                alt={article.title}
                className="w-full h-[500px] object-cover hover:scale-105 transition duration-700"
              />
            </div>
          )}

          {/* DATE */}
          <p className="text-sm uppercase tracking-widest text-teal-600 font-semibold mb-4">
            {new Date(article.createdAt).toDateString()}
          </p>

          {/* TITLE */}
          <h1 className="text-4xl md:text-6xl font-bold text-slate-900 leading-tight mb-10">
            {article.title}
          </h1>

          {/* ARTICLE BODY */}
          <article
            className="
              prose
              prose-lg
              md:prose-xl
              max-w-none

              prose-headings:font-bold
              prose-headings:text-slate-900
              prose-headings:leading-tight
              prose-headings:mt-12
              prose-headings:mb-6

              prose-h1:text-5xl
              prose-h2:text-4xl
              prose-h3:text-3xl

              prose-p:text-gray-700
              prose-p:leading-9
              prose-p:mb-7

              prose-strong:text-black

              prose-ul:my-8
              prose-li:mb-3

              prose-a:text-teal-600
              hover:prose-a:text-teal-800

              prose-img:rounded-2xl
              prose-img:shadow-xl
            "
            dangerouslySetInnerHTML={{
              __html: article.body,
            }}
          />

          {/* BACK BUTTON */}
          <div className="mt-16">
            <Link
              href="/blog"
              className="inline-flex items-center px-7 py-3 border border-teal-600 text-teal-600 rounded-xl hover:bg-teal-600 hover:text-white transition duration-300"
            >
              ← Back to Blog
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}