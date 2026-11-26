import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import Header from "./(public)/shared/header";
import Footer from "./(public)/shared/footer";

export const metadata: Metadata = {
  title: "Page Not Found | Impact Lives Care",
};

export default function NotFound() {
  return (
    <>
      <Header />
      <main className="mx-auto flex w-full max-w-2xl flex-1 flex-col items-center justify-center px-6 py-24 text-center">
        <p className="text-xs font-semibold tracking-[0.18em] text-primary sm:text-sm">
          PAGE NOT FOUND
        </p>
        <h1 className="mt-5 text-3xl leading-tight font-semibold tracking-tight text-foreground sm:text-4xl">
          We couldn&apos;t find that page.
        </h1>
        <p className="mt-4 text-base leading-relaxed text-muted-foreground">
          The page may have moved or no longer exists. Let&apos;s get you back
          to the care you&apos;re looking for.
        </p>
        <div className="mt-8 flex flex-col gap-4 sm:flex-row">
          <Link href="/" className={cn(buttonVariants(), "h-12 rounded-xl px-6")}>
            Go to Home
          </Link>
          <Link
            href="/services"
            className={cn(buttonVariants({ variant: "outline" }), "h-12 gap-3 rounded-xl px-6")}
          >
            Our Services
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </div>
      </main>
      <Footer />
    </>
  );
}
