import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowLeft, Check } from "lucide-react";
import { useId, type ReactNode } from "react";
import { useForm } from "react-hook-form";
import * as z from "zod/mini";
import { Button } from "@/components/ui/Button";
import { addons, bookPage } from "@/content/site";
import { cn } from "@/lib/utils";

const copy = bookPage.details;

const detailsSchema = z.object({
  name: z.string().check(z.trim(), z.minLength(2, { error: copy.nameError })),
  email: z.string().check(z.trim(), z.email({ error: copy.emailError })),
  // Optional: empty, or something that looks like a phone number
  phone: z.string().check(z.trim(), z.regex(/^$|^\+?[\d\s().-]{7,20}$/, { error: copy.phoneError })),
  arrival: z.enum(["unsure", "morning", "afternoon", "evening"]),
  notes: z.string().check(z.maxLength(600, { error: copy.notesError })),
});
type Details = z.infer<typeof detailsSchema>;

type Props = {
  /** Add-on ids chosen. They live in the URL, so they are not part of the form values. */
  chosen: string[];
  onToggleAddon: (id: string) => void;
  onBack: () => void;
  onConfirm: () => void;
  /** Formatted total for the submit button */
  total: string;
  titleId: string;
};

const labelClass = "text-[11.5px] font-extrabold tracking-[0.18em] text-ink-3 uppercase";

/**
 * Step 3: guest details (react-hook-form + zod: name and email required, phone optional), add-ons and notes.
 * Front-end only: the details are validated, then the confirmation is simulated. Nothing personal goes in the URL.
 */
export function DetailsForm({ chosen, onToggleAddon, onBack, onConfirm, total, titleId }: Props) {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<Details>({
    resolver: zodResolver(detailsSchema),
    defaultValues: { name: "", email: "", phone: "", arrival: "unsure", notes: "" },
  });

  return (
    <form noValidate aria-labelledby={titleId} onSubmit={handleSubmit(onConfirm)} className="flex flex-col gap-[26px]">
      <div className="grid gap-x-7 gap-y-[22px] md:grid-cols-2">
        <Field label={copy.name} error={errors.name?.message}>
          {(a) => <input {...a} type="text" autoComplete="name" placeholder={copy.namePlaceholder} required className="input-line" {...register("name")} />}
        </Field>
        <Field label={copy.email} error={errors.email?.message}>
          {(a) => <input {...a} type="email" autoComplete="email" placeholder={copy.emailPlaceholder} required className="input-line" {...register("email")} />}
        </Field>
        <Field label={copy.phone} hint={copy.optional} error={errors.phone?.message}>
          {(a) => <input {...a} type="tel" autoComplete="tel" placeholder={copy.phonePlaceholder} className="input-line" {...register("phone")} />}
        </Field>
        <Field label={copy.arrival}>
          {(a) => (
            <select {...a} className="input-line cursor-pointer" {...register("arrival")}>
              {copy.arrivals.map((o) => (
                <option key={o.value} value={o.value}>
                  {o.label}
                </option>
              ))}
            </select>
          )}
        </Field>
      </div>

      <fieldset className="flex flex-col gap-2.5">
        <legend className={cn(labelClass, "mb-2.5")}>{copy.addonsLegend}</legend>
        {addons.map((a) => {
          const on = chosen.includes(a.id);
          return (
            <label
              key={a.id}
              className={cn(
                "flex cursor-pointer items-center gap-3.5 rounded-[14px] border px-4 py-3.5 transition-colors duration-300 has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-saffron",
                on ? "border-jungle bg-sage-2" : "border-line hover:border-line-2",
              )}
            >
              <input type="checkbox" checked={on} onChange={() => onToggleAddon(a.id)} className="sr-only" />
              <span
                aria-hidden
                className={cn("grid size-[22px] shrink-0 place-items-center rounded-md border-[1.5px] text-white", on ? "border-jungle bg-jungle" : "border-line-2")}
              >
                {on && <Check size={14} strokeWidth={2.4} />}
              </span>
              <span className="grow">
                <b>{a.name}</b> <span className="text-sm text-ink-2">{a.note}</span>
              </span>
              <b>{"flat" in a ? `$${a.flat}` : `$${a.perPerson}`}</b>
            </label>
          );
        })}
      </fieldset>

      <Field label={copy.notes} error={errors.notes?.message}>
        {(a) => <textarea {...a} rows={3} placeholder={copy.notesPlaceholder} className="input-line h-[90px] resize-none pt-3" {...register("notes")} />}
      </Field>

      <div className="flex flex-wrap items-center justify-between gap-3.5">
        <Button type="button" variant="outline" size="sm" onClick={onBack}>
          <ArrowLeft size={16} strokeWidth={1.6} aria-hidden />
          {copy.back}
        </Button>
        <Button type="submit" className="h-[58px]!" disabled={isSubmitting}>
          {copy.submit(total)}
        </Button>
      </div>
    </form>
  );
}

type A11y = { id: string; "aria-invalid"?: true; "aria-describedby"?: string };

/** Label + control + optional hint and error, wired with id, aria-invalid and aria-describedby. */
function Field({ label, hint, error, children }: { label: string; hint?: string; error?: string; children: (a: A11y) => ReactNode }) {
  const id = useId();
  const errorId = `${id}-error`;
  return (
    <div className="flex flex-col gap-1">
      <label htmlFor={id} className={labelClass}>
        {label}
        {hint && <span className="ml-1.5 font-semibold tracking-normal normal-case">({hint})</span>}
      </label>
      {children({ id, "aria-invalid": error ? true : undefined, "aria-describedby": error ? errorId : undefined })}
      {error && (
        <p id={errorId} className="mt-1 text-[13px] font-semibold text-saffron-d">
          {error}
        </p>
      )}
    </div>
  );
}
