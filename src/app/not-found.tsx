import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center px-4 text-center">
      <span className="inline-flex items-center gap-2 rounded-full border border-[#E7ECF5] bg-[#F5F8FF] px-4 py-1.5 text-[12px] font-semibold text-[#174A9B]">
        <span className="h-1.5 w-1.5 rounded-full bg-[#E66B70]" />
        404
      </span>
      <h1 className="mt-5 type-section text-[#101B35]">Page not found</h1>
      <p className="mt-3 max-w-[420px] type-body text-[#697386]">
        The page you requested could not be found. Return to the ClinQo home page to explore our clinical workflow platform.
      </p>
      <Link
        href="/"
        className="mt-7 inline-flex items-center justify-center rounded-full bg-[#101B35] px-6 py-3 text-[14px] font-semibold text-white transition hover:bg-[#174A9B]"
      >
        Back to Home
      </Link>
    </div>
  );
}
