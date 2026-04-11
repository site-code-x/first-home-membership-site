import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="mx-auto max-w-3xl px-6 py-24 text-center">
      <h1 className="text-3xl font-semibold">Page not found</h1>
      <p className="mt-4 text-muted">Let’s get you back to your homeowner plan.</p>
      <Link href="/" className="mt-6 inline-block text-accentDark underline">
      <Link href="/" className="mt-6 inline-block text-sage underline">
        Return home
      </Link>
    </div>
  );
}
