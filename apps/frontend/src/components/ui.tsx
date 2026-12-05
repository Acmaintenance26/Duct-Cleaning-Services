import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";

export function cn(...c: (string | false | null | undefined)[]) {
  return c.filter(Boolean).join(" ");
}

type Variant = "primary" | "cta" | "gold" | "ghost" | "whatsapp" | "dark";

const variants: Record<Variant, string> = {
  primary: "bg-arctic text-obsidian hover:bg-white",
  /** The one main action per screen (Stage 3): warm orange with navy text. */
  cta: "bg-orange text-obsidian hover:bg-[#f59456]",
  gold: "bg-gold text-obsidian hover:bg-[#d8bb88]",
  ghost: "border border-current/30 hover:bg-white/10",
  whatsapp: "bg-emerald text-white hover:bg-[#08855f]",
  dark: "bg-obsidian text-white hover:bg-steel",
};

const base =
  "inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition-colors duration-300 min-h-11";

export function ButtonLink({
  href,
  variant = "primary",
  className,
  children,
  external,
  ...rest
}: { href: string; variant?: Variant; external?: boolean; children: ReactNode } & Omit<ComponentProps<"a">, "href">) {
  const cls = cn(base, variants[variant], className);
  if (external || href.startsWith("http") || href.startsWith("tel:")) {
    return (
      <a href={href} className={cls} {...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})} {...rest}>
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={cls} {...rest}>
      {children}
    </Link>
  );
}

export function Button({ variant = "primary", className, ...rest }: { variant?: Variant } & ComponentProps<"button">) {
  return <button className={cn(base, variants[variant], "disabled:opacity-50 disabled:pointer-events-none", className)} {...rest} />;
}

export function Container({ className, ...rest }: ComponentProps<"div">) {
  return <div className={cn("mx-auto w-full max-w-7xl px-5 sm:px-8", className)} {...rest} />;
}

export function Section({
  tone = "light",
  className,
  children,
  id,
}: {
  tone?: "light" | "dark" | "mist";
  className?: string;
  children: ReactNode;
  id?: string;
}) {
  const tones = {
    light: "bg-platinum text-obsidian",
    mist: "bg-mist/50 text-obsidian",
    dark: "bg-obsidian text-white",
  };
  return (
    <section id={id} className={cn("py-16 sm:py-24", tones[tone], className)}>
      <Container>{children}</Container>
    </section>
  );
}

export function Eyebrow({ children, dark }: { children: ReactNode; dark?: boolean }) {
  return (
    <p className={cn("text-xs font-semibold uppercase tracking-[0.22em]", dark ? "text-gold" : "text-steel")}>{children}</p>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  lead,
  dark,
  center,
}: {
  eyebrow?: string;
  title: string;
  lead?: string;
  dark?: boolean;
  center?: boolean;
}) {
  return (
    <div className={cn("mb-10 max-w-3xl", center && "mx-auto text-center")}>
      {eyebrow && <Eyebrow dark={dark}>{eyebrow}</Eyebrow>}
      <h2 className="mt-3 text-3xl sm:text-5xl font-semibold leading-tight">{title}</h2>
      {lead && <p className={cn("mt-4 text-lg leading-relaxed", dark ? "text-mist" : "text-steel")}>{lead}</p>}
    </div>
  );
}

export function Card({ className, ...rest }: ComponentProps<"div">) {
  return (
    <div
      className={cn("rounded-2xl border border-mist bg-white p-6 shadow-sm transition-shadow duration-300 hover:shadow-lg", className)}
      {...rest}
    />
  );
}

const field =
  "w-full rounded-xl border border-mist bg-white px-4 py-3 text-obsidian placeholder:text-steel/50 focus:border-arctic min-h-11";

export function Field({ label, id, error, ...rest }: { label: string; id: string; error?: string } & ComponentProps<"input">) {
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-sm font-medium text-obsidian">
        {label}
      </label>
      <input id={id} className={field} aria-invalid={!!error} aria-describedby={error ? `${id}-err` : undefined} {...rest} />
      {error && (
        <p id={`${id}-err`} className="mt-1 text-sm text-red-700">
          {error}
        </p>
      )}
    </div>
  );
}

export function SelectField({
  label,
  id,
  children,
  ...rest
}: { label: string; id: string; children: ReactNode } & ComponentProps<"select">) {
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-sm font-medium text-obsidian">
        {label}
      </label>
      <select id={id} className={field} {...rest}>
        {children}
      </select>
    </div>
  );
}

export function TextArea({ label, id, ...rest }: { label: string; id: string } & ComponentProps<"textarea">) {
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-sm font-medium text-obsidian">
        {label}
      </label>
      <textarea id={id} rows={4} className={field} {...rest} />
    </div>
  );
}
