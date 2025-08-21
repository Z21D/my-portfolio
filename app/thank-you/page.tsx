import Link from "next/link";

export default function ThankYou() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-white dark:bg-black text-black dark:text-white px-6 text-center">
      <h1 className="text-4xl md:text-5xl font-bold mb-6">🎉 Thank You!</h1>
      <p className="text-lg md:text-xl mb-6">
        Your message has been sent successfully. I&apos;ll get back to you soon.
      </p>
      <Link
        href="/"
        className="px-6 py-3 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition duration-300"
      >
        Back to Home
      </Link>
    </div>
  );
}
