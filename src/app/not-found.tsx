import Link from "next/link";

export default function NotFound() {
  return (
    <section className="section flex min-h-[80svh] items-center">
      <div className="wrap text-center">
        <p className="display text-[clamp(6rem,4rem+10vw,14rem)]">404</p>
        <h1 className="mt-4 text-2xl font-semibold sm:text-3xl">Page not found</h1>
        <p className="mx-auto mt-3 max-w-md">
          The page you&apos;re looking for doesn&apos;t exist or has moved.
        </p>
        <Link href="/" className="btn btn-main mt-8">
          Back to home
        </Link>
      </div>
    </section>
  );
}
