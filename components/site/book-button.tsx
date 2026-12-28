import Link from "next/link";

export function BookButton({ className = "btn" }: { className?: string }) {
  return (
    <Link className={className} href="/book">
      Book a Consultation
    </Link>
  );
}
