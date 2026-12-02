import Link from "next/link";

export default function NotFound() {
  return (
    <main className="mx-auto flex min-h-dvh max-w-[1440px] flex-col justify-center px-5 sm:px-8 lg:px-12">
      <p className="eyebrow">Error 404</p>
      <h1 className="mt-6 text-[clamp(3rem,10vw,9rem)] font-medium leading-[0.9] tracking-[-0.055em]">
        Nothing <span className="font-serif font-normal italic text-silver">here.</span>
      </h1>
      <Link
        href="/"
        className="mt-10 inline-flex h-12 w-fit items-center rounded-full bg-bone px-6 text-sm font-medium text-ink"
      >
        Back to the portfolio
      </Link>
    </main>
  );
}
