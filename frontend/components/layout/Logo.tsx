import Image from "next/image";
import Link from "next/link";

const logo = {
  src: "/images/brand/logo-horizontal-bajada-on-dark.png",
  width: 817,
  height: 290,
} as const;

export function Logo({ variant = "header" }: { variant?: "header" | "footer" }) {
  return (
    <Link href="/" className="inline-flex shrink-0 items-center" aria-label="Spezia Salde, inicio">
      <Image
        src={logo.src}
        alt=""
        width={logo.width}
        height={logo.height}
        priority={variant === "header"}
        quality={100}
        className={variant === "header" ? "h-[52px] w-auto sm:h-16" : "h-[76px] w-auto"}
      />
    </Link>
  );
}
