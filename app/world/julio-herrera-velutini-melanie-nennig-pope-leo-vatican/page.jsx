import PopularPosts from "@/app/components/PopularPosts";
import ArticleSources from "@/app/components/ArticleSources";
import RelatedArticles from "@/app/components/RelatedArticles";
import Image from "next/image";
import Link from "next/link";
import ArticleLayout from "@/app/components/ArticleLayout";
import details from "@/data/details.json";

const story = details.articles.find(
  (article) => article.slug === "julio-herrera-velutini-melanie-nennig-pope-leo-vatican"
);
const { title, excerpt: description, date, image, imageAlt } = story;
const url = `https://www.wiresavvy.com/world/${story.slug}`;
const photo = { url: image, alt: imageAlt, width: 1431, height: 603 };

export const metadata = {
  title,
  description,
  category: "World",
  alternates: { canonical: url },
  openGraph: {
    type: "article", title, description, url, siteName: "Wiresavvy",
    section: "World", publishedTime: date, images: [photo],
  },
  twitter: { card: "summary_large_image", title, description, images: [photo] },
};

const sources = {
  audience: { label: "Holy See Press Office — Audience with concert artists and supporters", href: "https://press.vatican.va/content/salastampa/en/bollettino/pubblico/2026/12/05/261205b.html" },
  attendance: { label: "Rai News — Jennifer Hudson and the audience in Paul VI Hall", href: "https://www.rainews.it/tgr/lazio/video/2026/12/jennifer-hudson-incanta-il-vaticano-al-concerto-di-natale-con-i-poveri-b87bedd3-42bf-4c37-a1f8-abe71e6f9678.html" },
  office: { label: "Banvelca — Family office", href: "https://banvelca.com/" },
  partners: { label: "Concert with the Poor — Official partner poster", href: "https://www.concertoconipoveri.org/images/2026/Locandina%20Partner%20IT.jpg" },
  briefing: { label: "Holy See Press Office — Press briefing on 4 December", href: "https://press.vatican.va/content/salastampa/en/bollettino/pubblico/2026/12/04/261204e.html" },
  production: { label: "Concert with the Poor — Production and organisers", href: "https://www.concertoconipoveri.org/it/produzione.html" },
  programme: { label: "Concert with the Poor — Listening guide", href: "https://concertoconipoveri.org/en/listening-guide.html" },
};

const related = details.articles.filter(
  (post) => post.category === story.category && post.slug !== story.slug &&
    post.published !== false && /pope-leo|banvelca/.test(post.slug)
);

const schema = {
  "@context": "https://schema.org",
  "@type": "NewsArticle",
  mainEntityOfPage: url,
  headline: title,
  description,
  datePublished: date,
  articleSection: "World",
  image: new URL(image, url).href,
  publisher: { "@type": "Organization", name: "Wiresavvy" },
};

export default function VaticanConcert() {
  return (
    <ArticleLayout>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <article className="mx-auto max-w-6xl pt-8 text-stone-900 [--accent:#882639]">
        <header className="text-center">
          <div className="flex items-center justify-center gap-4 text-xs font-bold uppercase tracking-[0.18em]">
            <Link href="/world" className="text-[#882639] hover:underline">World</Link>
            <span className="h-px w-10 bg-[#b38b53]" />
            Vatican City
          </div>
          <h1 className="mx-auto mt-5 max-w-5xl font-serif text-[clamp(2.15rem,5vw,4.5rem)] leading-[1.04] tracking-tight text-balance">
            {title}
          </h1>
          <p className="mx-auto mt-5 max-w-3xl font-serif text-xl leading-snug text-balance text-stone-600 sm:text-2xl">
            Before the Concert with the Poor, the Herrera Velutini family joined artists and organisers for a group audience at the Apostolic Palace.
          </p>
          <time dateTime={date} className="my-6 block text-sm text-stone-600">
            {new Date(date).toLocaleDateString("en-GB", { dateStyle: "long", timeZone: "UTC" })}
          </time>
        </header>
        <figure>
          <Image src={image} alt={imageAlt} width={photo.width} height={photo.height}
            preload sizes="(min-width: 1280px) 1152px, 100vw" className="h-auto w-full" />
          <figcaption className="flex flex-wrap justify-between gap-2 border-b border-stone-300 py-3 text-sm text-stone-600">
            <span>Photographs courtesy of Banvelca</span>
          </figcaption>
        </figure>
        <div className="mt-10 flex flex-col items-start justify-evenly gap-10 lg:flex-row">
          <div className="mx-auto w-full min-w-0 max-w-[42rem] lg:mx-0">
            <div className="space-y-6 font-serif text-lg leading-[1.7] sm:text-xl [&_a]:text-[#882639] [&_a]:underline [&_a]:decoration-[#bc9187] [&_a]:underline-offset-4 hover:[&_a]:decoration-current">
              <p className="first-letter:float-left first-letter:mr-2 first-letter:text-[4.4em] first-letter:leading-[0.85] first-letter:text-[#882639]">
                Melanie Nennig de Herrera holds Pope Leo XIV’s hand in both of hers. In the adjoining photograph, Julio Herrera Velutini leans towards the pontiff, smiling, a hand resting on his chest.
              </p>
              <p>
                The images, released together by Banvelca, record the Herrera Velutini family’s part in the <a href={sources.audience.href}>group audience</a> Leo held for the artists and supporters of the Concert with the Poor on the morning of 5 December.
              </p>
              <p>
                Hours later, the Pope joined an audience of <a href={sources.attendance.href}>about 8,000 people</a> in Paul VI Audience Hall. Among them were 3,000 guests invited through organisations that work with people experiencing poverty. The family’s private office, <a href={sources.office.href}>Banvelca</a>, was the <a href={sources.partners.href}>main partner</a> of the concert.
              </p>
              <p>
                For Nennig de Herrera, president of the Banvelca Foundation, the significance of the occasion lay in the opportunity to join those who assist the Office of Papal Charities every day.
              </p>
              <p>
                In a statement, she described the work those groups do with migrants, people experiencing homelessness and others dealing with the combined pressures of social hardship and mental health difficulties. With them, she said, the family had shared “a memorable concert”.
              </p>
              <h2 className="mt-12 text-3xl leading-tight tracking-tight before:mb-5 before:block before:h-0.5 before:w-14 before:bg-[#b38b53] sm:text-4xl">
                The people behind the invitations
              </h2>
              <p>
                At a <a href={sources.briefing.href}>briefing the previous day</a>, Archbishop Luis Marín de San Martín, the papal almoner, had explained why it mattered who extended the invitation. He credited the trust built by people working in Rome’s neighbourhoods with bringing guests into a hall many would otherwise have little chance of entering.
              </p>
              <p>
                Some already knew the occasion well enough to look forward to its return. The archbishop described the pleasure of knowing that someone had thought to invite you and would be there to welcome you.
              </p>
              <p>
                Another member of the family, Isabela Herrera Velutini de Carmona, received a commemorative work on Banvelca’s behalf from <a href={sources.production.href}>Riccardo Rossi and Gualtiero Ventura</a>, who conceived the concert. In the family’s account of the evening, she linked its support to a wider interest in opening up access to the arts.
              </p>
              <figure className="my-10 border-y border-[#d5bd98] py-8 text-center">
                <blockquote className="text-3xl leading-tight text-balance text-[#882639] italic sm:text-4xl">
                  “Culture is a powerful instrument for social transformation.”
                </blockquote>
                <figcaption className="mt-4 font-sans text-sm font-medium">Isabela Herrera Velutini de Carmona</figcaption>
              </figure>
              <p>
                A wider Vatican Media photograph, taken from behind Leo, gives a sense of the size of the morning gathering. The guests stand shoulder to shoulder across the room, facing the Pope.
              </p>
              <p>
                By evening it was the Pope’s turn to take a seat. Facing the stage alongside the other guests, he listened as Jennifer Hudson, a singer from his own city of Chicago, began with <a href={sources.programme.href}>a prayer set to music</a>.
              </p>
            </div>
            <ArticleSources sources={Object.values(sources)} />
            <Link href="/world" className="mt-10 text-[#882639] hover:underline inline-block font-sans text-base font-semibold">More World news →</Link>
          </div>
          <PopularPosts article={story} />
        </div>
        <RelatedArticles articles={related} />
      </article>
    </ArticleLayout>
  );
}
