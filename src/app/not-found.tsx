import Link from "next/link";

export default function NotFound() {
  return (
    <section className="wrap py-52 text-center">
      <h1 className="display text-[clamp(3rem,8vw,6rem)]">This page is not here.</h1>
      <p className="mt-5 text-xl text-olive">The address may have changed. Every residence is listed on one page.</p>
      <Link href="/stays" className="btn btn-brass mt-10">See the residences</Link>
    </section>
  );
}
