import Link from "next/link";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-6 bg-[#f3f3ee] px-6 text-center text-[#25332a]">
      <Link
        className="text-xl font-bold tracking-tight"
        href="/"
      >
        <span aria-hidden="true" className="mr-2 inline-grid size-8 place-items-center rounded-lg bg-[#294435] font-serif text-lg text-[#f3f3ee]">M</span>
        morrow
      </Link>
      <h1 className="max-w-xl font-serif text-5xl leading-tight tracking-tight sm:text-6xl">
        Make space for what&apos;s <em className="text-[#526c56]">next.</em>
      </h1>
      <p className="max-w-md text-sm leading-7 text-[#788178]">
        A calmer way to bring your ideas to life. Your next chapter starts with
        one small step.
      </p>
      <div className="flex flex-wrap justify-center gap-3 pt-2">
        <Link
          className="rounded-lg bg-[#294435] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#355a43]"
          href="/signup"
        >
          Create your account
        </Link>
        <Link
          className="rounded-lg border border-[#d9dfd7] bg-white px-6 py-3 text-sm font-semibold text-[#405045] transition-colors hover:bg-[#f9faf8]"
          href="/login"
        >
          Sign in
        </Link>
      </div>
    </main>
  );
}
