import Link from "next/link";

async function getArticleBySlug(slug: string) {
  try {
    const res = await fetch(
      `${process.env.NEXT_PUBLIC_BACKEND_URL}/article/${slug}`,
      {
        cache: "no-store",
      }
    );

    if (!res.ok) return null;

    return await res.json();
  } catch (error) {
    console.error("Error fetching article:", error);
    return null;
  }
}

function formatArticleBodyToHTML(rawBody: string) {
  if (!rawBody) return "";

  if (/<[a-z][\s\S]*>/i.test(rawBody)) return rawBody;

  return rawBody
    .split(/\n\n+/)
    .map((block) => {
      const trimmed = block.trim();

      if (!trimmed) return "";

      if (
        trimmed.length < 60 &&
        !trimmed.endsWith(".") &&
        !trimmed.endsWith("?")
      ) {
        return `<h2 class="text-2xl font-bold text-slate-900 mt-10 mb-4">${trimmed}</h2>`;
      }

      return `<p class="text-slate-600 leading-8 mb-6">${trimmed}</p>`;
    })
    .join("");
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
      <div className="text-center mt-20 text-xl font-semibold">
        News Not Found
      </div>
    );
  }

  const formattedHTMLContent = formatArticleBodyToHTML(article.body);

  return (
    <section className="bg-[#f8fafc] min-h-screen py-12">
      <div className="max-w-4xl mx-auto px-4">

        {article.imageUrl && (
          <img
            src={article.imageUrl}
            alt={article.title}
            className="w-full h-[400px] object-cover rounded-2xl mb-8"
          />
        )}

        <div className="mb-4">
          <span className="inline-block bg-red-100 text-red-600 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
            News
          </span>
        </div>

        <h1 className="text-4xl font-extrabold mb-4 text-slate-900">
          {article.title}
        </h1>

        <p className="text-sm text-slate-500 mb-8">
          {new Date(article.createdAt).toLocaleDateString("en-US", {
            year: "numeric",
            month: "long",
            day: "numeric",
          })}
        </p>

        <article
          className="prose prose-lg max-w-none"
          dangerouslySetInnerHTML={{
            __html: formattedHTMLContent,
          }}
        />

        <div className="mt-10 pt-6 border-t border-slate-200">
          <Link
            href="/news"
            className="inline-flex items-center px-5 py-3 rounded-lg bg-teal-600  text-white font-medium hover:bg-red-700 transition"
          >
            ← Back to News
          </Link>
        </div>
      </div>
    </section>
  );
}