import { useMutation } from "@tanstack/react-query";
import { useLocation } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { ArrowRight, CircleAlert, CircleCheck, LoaderCircle } from "lucide-react";
import { useId, useRef, useState, type FormEvent, type ReactNode } from "react";
import type { z } from "zod";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import {
  budgetOptions,
  contactSchema,
  engagementOptions,
  experienceOptions,
  remoteSchema,
  type SubmitResult,
} from "@/lib/enquiries";
import { submitContactEnquiry, submitRemoteEnquiry } from "@/lib/enquiries.functions";
import { serviceOptions } from "@/lib/site";
import { cn } from "@/lib/utils";
import { cta } from "./cta";

type Errors = Record<string, string>;
type Values = Record<string, string>;

const controlClass = "h-12 rounded-xl border-input bg-background/60 text-base md:text-base";

function toErrors(error: z.ZodError): Errors {
  const out: Errors = {};
  for (const issue of error.issues) {
    const key = String(issue.path[0] ?? "form");
    if (!out[key]) out[key] = issue.message;
  }
  return out;
}

function Field({
  id,
  label,
  error,
  required,
  hint,
  className,
  children,
}: {
  id: string;
  label: string;
  error: string | undefined;
  required?: boolean;
  hint?: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <div className={cn("flex flex-col gap-2", className)}>
      <Label htmlFor={id} className="text-sm font-medium text-foreground">
        {label}
        {required ? (
          <span className="text-cyan" aria-hidden="true">
            {" "}
            *
          </span>
        ) : (
          <span className="font-normal text-muted-foreground"> (optional)</span>
        )}
      </Label>
      {children}
      {hint && !error && <p className="text-xs text-muted-foreground">{hint}</p>}
      {error && (
        <p id={`${id}-error`} className="flex items-center gap-1.5 text-sm text-destructive">
          <CircleAlert className="size-4 shrink-0" aria-hidden="true" />
          {error}
        </p>
      )}
    </div>
  );
}

type Props = {
  kind: "contact" | "remote";
  defaultService?: string;
  className?: string;
};

const contactDefaults: Values = {
  fullName: "",
  businessEmail: "",
  companyName: "",
  country: "",
  websiteUrl: "",
  serviceRequired: "",
  estimatedBudget: "",
  projectDetails: "",
};

const remoteDefaults: Values = {
  fullName: "",
  businessEmail: "",
  companyName: "",
  country: "",
  websiteUrl: "",
  requiredRole: "",
  numberOfResources: "1",
  experienceLevel: "",
  engagementType: "",
  expectedStartDate: "",
  additionalRequirements: "",
};

export function EnquiryForm({ kind, defaultService, className }: Props) {
  const uid = useId();
  const { pathname } = useLocation();
  const initial =
    kind === "contact" ? { ...contactDefaults, serviceRequired: defaultService ?? "" } : remoteDefaults;
  const [values, setValues] = useState<Values>(initial);
  const [errors, setErrors] = useState<Errors>({});
  const [trap, setTrap] = useState("");
  const [serverError, setServerError] = useState<string | null>(null);
  const [done, setDone] = useState(false);
  const openedAt = useRef(Date.now());
  const formRef = useRef<HTMLFormElement>(null);

  const sendContact = useServerFn(submitContactEnquiry);
  const sendRemote = useServerFn(submitRemoteEnquiry);

  const mutation = useMutation({
    mutationFn: async (): Promise<SubmitResult> => {
      const meta = { sourcePage: pathname, trap, elapsedMs: Date.now() - openedAt.current };
      if (kind === "contact") {
        return sendContact({ data: contactSchema.parse({ ...values, ...meta }) });
      }
      return sendRemote({
        data: remoteSchema.parse({ ...values, numberOfResources: Number(values["numberOfResources"]), ...meta }),
      });
    },
    onSuccess: (result) => {
      if (result.ok) setDone(true);
      else setServerError(result.message);
    },
    onError: () => {
      setServerError("We couldn't send your enquiry just now. Please check your connection and try again.");
    },
  });

  const set = (key: string) => (value: string) => {
    setValues((v) => ({ ...v, [key]: value }));
    if (errors[key]) setErrors(({ [key]: _removed, ...rest }) => rest);
  };

  const id = (key: string) => `${uid}-${key}`;
  const aria = (key: string) => ({
    id: id(key),
    "aria-invalid": errors[key] ? true : undefined,
    "aria-describedby": errors[key] ? `${id(key)}-error` : undefined,
  });

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (mutation.isPending) return;
    setServerError(null);
    const parsed =
      kind === "contact"
        ? contactSchema.safeParse(values)
        : remoteSchema.safeParse({ ...values, numberOfResources: Number(values["numberOfResources"]) });
    if (!parsed.success) {
      const next = toErrors(parsed.error);
      setErrors(next);
      const first = Object.keys(next)[0];
      if (first) formRef.current?.querySelector<HTMLElement>(`#${CSS.escape(id(first))}`)?.focus();
      return;
    }
    setErrors({});
    mutation.mutate();
  };

  const reset = () => {
    setValues(initial);
    setErrors({});
    setServerError(null);
    setDone(false);
    openedAt.current = Date.now();
    mutation.reset();
  };

  if (done) {
    return (
      <div role="status" className={cn("panel flex flex-col items-start gap-4 p-8 sm:p-10", className)}>
        <CircleCheck className="size-10 text-success" aria-hidden="true" />
        <h3 className="display-3">Thank you. Your enquiry has been received.</h3>
        <p className="max-w-prose text-muted-foreground">
          Your details have been recorded and passed to the nxt wave group team, who will review your requirements.
        </p>
        <button type="button" onClick={reset} className={cta({ variant: "outline", size: "sm" })}>
          Send another enquiry
        </button>
      </div>
    );
  }

  const v = (key: string) => values[key] ?? "";
  const errorCount = Object.keys(errors).length;

  return (
    <form ref={formRef} onSubmit={onSubmit} noValidate className={cn("panel p-6 sm:p-8 lg:p-10", className)}>
      {errorCount > 0 && (
        <p role="alert" className="mb-6 rounded-xl border border-destructive/50 bg-destructive/10 px-4 py-3 text-sm text-destructive">
          Please correct {errorCount === 1 ? "the highlighted field" : `the ${errorCount} highlighted fields`} and try
          again.
        </p>
      )}

      <div className="grid gap-5 sm:grid-cols-2">
        <Field id={id("fullName")} label="Full Name" required error={errors["fullName"]}>
          <Input {...aria("fullName")} className={controlClass} autoComplete="name" maxLength={100} value={v("fullName")} onChange={(e) => set("fullName")(e.target.value)} />
        </Field>
        <Field id={id("businessEmail")} label="Business Email" required error={errors["businessEmail"]}>
          <Input {...aria("businessEmail")} type="email" inputMode="email" className={controlClass} autoComplete="email" maxLength={255} value={v("businessEmail")} onChange={(e) => set("businessEmail")(e.target.value)} />
        </Field>
        <Field id={id("companyName")} label="Company Name" required error={errors["companyName"]}>
          <Input {...aria("companyName")} className={controlClass} autoComplete="organization" maxLength={150} value={v("companyName")} onChange={(e) => set("companyName")(e.target.value)} />
        </Field>
        <Field id={id("country")} label="Country" required error={errors["country"]}>
          <Input {...aria("country")} className={controlClass} autoComplete="country-name" maxLength={80} value={v("country")} onChange={(e) => set("country")(e.target.value)} />
        </Field>
        <Field id={id("websiteUrl")} label="Website URL" error={errors["websiteUrl"]} className={kind === "remote" ? "" : "sm:col-span-2"}>
          <Input {...aria("websiteUrl")} inputMode="url" className={controlClass} autoComplete="url" placeholder="example.com" maxLength={200} value={v("websiteUrl")} onChange={(e) => set("websiteUrl")(e.target.value)} />
        </Field>

        {kind === "contact" ? (
          <>
            <Field id={id("serviceRequired")} label="Service Required" required error={errors["serviceRequired"]}>
              <Select value={v("serviceRequired")} onValueChange={set("serviceRequired")}>
                <SelectTrigger {...aria("serviceRequired")} className={controlClass}>
                  <SelectValue placeholder="Select a service" />
                </SelectTrigger>
                <SelectContent>
                  {serviceOptions.map((o) => (
                    <SelectItem key={o} value={o}>
                      {o}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </Field>
            <Field id={id("estimatedBudget")} label="Estimated Budget" error={errors["estimatedBudget"]}>
              <Select value={v("estimatedBudget")} onValueChange={set("estimatedBudget")}>
                <SelectTrigger {...aria("estimatedBudget")} className={controlClass}>
                  <SelectValue placeholder="Select a range" />
                </SelectTrigger>
                <SelectContent>
                  {budgetOptions.map((o) => (
                    <SelectItem key={o} value={o}>
                      {o}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </Field>
            <Field id={id("projectDetails")} label="Project Details" required error={errors["projectDetails"]} className="sm:col-span-2">
              <Textarea {...aria("projectDetails")} rows={5} maxLength={3000} className="rounded-xl border-input bg-background/60 text-base md:text-base" placeholder="What would you like to achieve?" value={v("projectDetails")} onChange={(e) => set("projectDetails")(e.target.value)} />
            </Field>
          </>
        ) : (
          <>
            <Field id={id("requiredRole")} label="Required Professional Role" required error={errors["requiredRole"]} hint="For example: Full-Stack Developer, SEO Specialist, Video Editor.">
              <Input {...aria("requiredRole")} className={controlClass} maxLength={150} value={v("requiredRole")} onChange={(e) => set("requiredRole")(e.target.value)} />
            </Field>
            <Field id={id("numberOfResources")} label="Number of Resources" required error={errors["numberOfResources"]}>
              <Input {...aria("numberOfResources")} type="number" inputMode="numeric" min={1} max={500} className={controlClass} value={v("numberOfResources")} onChange={(e) => set("numberOfResources")(e.target.value)} />
            </Field>
            <Field id={id("experienceLevel")} label="Required Experience Level" required error={errors["experienceLevel"]}>
              <Select value={v("experienceLevel")} onValueChange={set("experienceLevel")}>
                <SelectTrigger {...aria("experienceLevel")} className={controlClass}>
                  <SelectValue placeholder="Select a level" />
                </SelectTrigger>
                <SelectContent>
                  {experienceOptions.map((o) => (
                    <SelectItem key={o} value={o}>
                      {o}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </Field>
            <Field id={id("engagementType")} label="Full-Time or Part-Time" required error={errors["engagementType"]}>
              <Select value={v("engagementType")} onValueChange={set("engagementType")}>
                <SelectTrigger {...aria("engagementType")} className={controlClass}>
                  <SelectValue placeholder="Select an option" />
                </SelectTrigger>
                <SelectContent>
                  {engagementOptions.map((o) => (
                    <SelectItem key={o} value={o}>
                      {o}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </Field>
            <Field id={id("expectedStartDate")} label="Expected Start Date" error={errors["expectedStartDate"]}>
              <Input {...aria("expectedStartDate")} type="date" className={controlClass} value={v("expectedStartDate")} onChange={(e) => set("expectedStartDate")(e.target.value)} />
            </Field>
            <Field id={id("additionalRequirements")} label="Additional Requirements" error={errors["additionalRequirements"]} className="sm:col-span-2">
              <Textarea {...aria("additionalRequirements")} rows={4} maxLength={3000} className="rounded-xl border-input bg-background/60 text-base md:text-base" placeholder="Skills, tools, time zone overlap or anything else we should know." value={v("additionalRequirements")} onChange={(e) => set("additionalRequirements")(e.target.value)} />
            </Field>
          </>
        )}
      </div>

      {/* Hidden from people; automated submissions tend to fill it. */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label>
          Leave this field empty
          <input tabIndex={-1} autoComplete="off" value={trap} onChange={(e) => setTrap(e.target.value)} />
        </label>
      </div>

      {serverError && (
        <p role="alert" className="mt-6 flex items-start gap-2 rounded-xl border border-destructive/50 bg-destructive/10 px-4 py-3 text-sm text-destructive">
          <CircleAlert className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
          {serverError}
        </p>
      )}

      <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="max-w-sm text-xs leading-relaxed text-muted-foreground">
          Fields marked <span className="text-cyan">*</span> are required. Your details are used only to respond to
          this enquiry.
        </p>
        <button type="submit" disabled={mutation.isPending} className={cn(cta({ size: "lg" }), "w-full sm:w-auto")}>
          {mutation.isPending ? (
            <>
              <LoaderCircle className="animate-spin" aria-hidden="true" />
              Sending
            </>
          ) : (
            <>
              {kind === "contact" ? "Send enquiry" : "Send remote resource enquiry"}
              <ArrowRight aria-hidden="true" />
            </>
          )}
        </button>
      </div>
    </form>
  );
}
