import Link from "next/link";

export default function NotFound() {
  return (
    <main className="sheet flex min-h-dvh flex-col justify-center">
      <p className="label text-accent">Page 404</p>
      <h1 className="mt-6 text-[clamp(3rem,9vw,8rem)] font-extrabold leading-[0.92] tracking-[-0.05em]">
        This page was <span className="marker">torn out.</span>
      </h1>
      <p className="hand mt-6 -rotate-2 text-[1.8rem]">nothing written here yet…</p>
      <Link href="/" className="btn-ink mt-10 w-fit">
        Back to the notebook
      </Link>
    </main>
  );
}
