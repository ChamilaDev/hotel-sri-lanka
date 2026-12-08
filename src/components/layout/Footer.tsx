import { zodResolver } from "@hookform/resolvers/zod";
import { Check } from "lucide-react";
import { useId } from "react";
import { useForm } from "react-hook-form";
import { Link } from "react-router-dom";
import * as z from "zod/mini";
import { Button } from "@/components/ui/Button";
import { Kicker } from "@/components/ui/Kicker";
import { brand, footer } from "@/content/site";
import { Logo } from "./Logo";

const newsletterSchema = z.object({
  email: z.email({ error: footer.newsletter.invalid }),
});
type Newsletter = z.infer<typeof newsletterSchema>;

const year = new Date().getFullYear();

const linkClass = "link-line self-start text-mist hover:text-cream transition-colors duration-300";

/** Jungle footer: newsletter row, four columns, a huge faded wordmark and the legal row. */
export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-jungle pt-[110px] pb-10 text-cream">
      <div className="wrap">
        <NewsletterRow />

        <div className="grid gap-10 pt-14 sm:grid-cols-2 lg:grid-cols-[minmax(0,1.4fr)_repeat(3,minmax(0,1fr))]">
          <div className="flex flex-col gap-3.5">
            <Logo className="self-start text-cream" />
            <p className="max-w-[320px] text-sm text-mist">{footer.blurb}</p>
          </div>
          <div className="flex flex-col gap-2.5 text-sm">
            <Kicker tone="gold" className="text-[11.5px]">
              {footer.visit.kicker}
            </Kicker>
            <p className="text-mist">
              {brand.address[0]}
              <br />
              {brand.address[1]}
            </p>
            <a href={footer.visit.mapUrl} target="_blank" rel="noreferrer" className={linkClass}>
              {footer.visit.directions}
              <span className="sr-only"> (opens Google Maps in a new tab)</span>
            </a>
          </div>
          <div className="flex flex-col gap-2.5 text-sm">
            <Kicker tone="gold" className="text-[11.5px]">
              {footer.contact.kicker}
            </Kicker>
            <a href={`mailto:${brand.email}`} className={linkClass}>
              {brand.email}
            </a>
          </div>
          <nav aria-label="Footer" className="flex flex-col gap-2.5 text-sm">
            <Kicker tone="gold" className="text-[11.5px]">
              {footer.explore.kicker}
            </Kicker>
            {footer.explore.links.map((link) => (
              <Link key={link.to} to={link.to} className={linkClass}>
                {link.label}
              </Link>
            ))}
          </nav>
        </div>

        <p
          aria-hidden
          className="mt-[72px] text-center font-display text-[clamp(80px,11vw,160px)] leading-[0.8] font-medium tracking-[0.02em] text-jungle-2 select-none"
        >
          {footer.wordmark}
        </p>

        <div className="mt-7 flex flex-wrap items-center justify-between gap-4 text-[12.5px] text-mist">
          <p>
            © {year} {footer.legal} <span className="text-mist/80">{footer.demo}</span>
          </p>
          <Link to={footer.credits.to} className={linkClass}>
            {footer.credits.label}
          </Link>
        </div>
      </div>
    </footer>
  );
}

function NewsletterRow() {
  const id = useId();
  const errorId = `${id}-error`;
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitSuccessful },
  } = useForm<Newsletter>({ resolver: zodResolver(newsletterSchema) });

  // Front-end only: the subscription is simulated.
  const onSubmit = () => undefined;

  return (
    <div className="grid items-end gap-10 border-b border-jungle-line pb-16 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] lg:gap-16">
      <div className="flex flex-col gap-[22px]">
        <Kicker tone="gold">{footer.newsletter.kicker}</Kicker>
        <p className="text-d2 max-w-[640px]">{footer.newsletter.title}</p>
      </div>
      <form noValidate onSubmit={handleSubmit(onSubmit)}>
        <div className="flex items-center gap-3 border-b border-jungle-line-2 pb-1.5 focus-within:border-saffron">
          <label className="grow">
            <span className="sr-only">{footer.newsletter.label}</span>
            <input
              type="email"
              autoComplete="email"
              placeholder={footer.newsletter.placeholder}
              aria-invalid={errors.email ? true : undefined}
              aria-describedby={errors.email ? errorId : undefined}
              disabled={isSubmitSuccessful}
              className="h-[52px] w-full bg-transparent text-[17px] text-cream outline-none placeholder:text-mist/80"
              {...register("email")}
            />
          </label>
          <Button type="submit" variant="white" size="sm" disabled={isSubmitSuccessful} className="disabled:opacity-100!">
            {isSubmitSuccessful ? (
              <>
                {footer.newsletter.done}
                <Check size={16} strokeWidth={1.6} aria-hidden />
              </>
            ) : (
              footer.newsletter.submit
            )}
          </Button>
        </div>
        {errors.email && (
          <p id={errorId} role="alert" className="mt-2 text-sm text-gold">
            {errors.email.message}
          </p>
        )}
        <p role="status" className="mt-2 min-h-[1lh] text-sm text-mist">
          {isSubmitSuccessful ? footer.newsletter.thanks : ""}
        </p>
      </form>
    </div>
  );
}
