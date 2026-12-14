import { useState, type FormEvent, type ReactNode } from "react";
import { SiWhatsapp } from "@icons-pack/react-simple-icons";
import { Phone } from "lucide-react";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { cn } from "@/lib/utils";
import { ENQUIRY_MODAL_DESCRIPTION_ID, type EnquiryPreset } from "./EnquiryModal";

export const ENQUIRY_FORMSPREE_ENDPOINT = "https://formspree.io/f/mgawznvr";

const WHATSAPP_URL = "https://wa.me/917425044822";
const CALL_URL = "tel:+917425044822";

const PROJECT_TYPES = [
  "Website",
  "Website + Google Business Profile",
  "Custom software",
  "Automation",
  "Not sure yet",
] as const;

const BUDGETS = [
  "Under ₹25,000",
  "₹25,000 – ₹50,000",
  "₹50,000 – ₹1,00,000",
  "₹1,00,000+",
  "Not sure yet",
] as const;

type Status = "idle" | "submitting" | "success" | "error";

type FormState = {
  name: string;
  business: string;
  email: string;
  phone: string;
  project_type: string;
  project_details: string;
  budget: string;
};

const EMPTY_FORM: FormState = {
  name: "",
  business: "",
  email: "",
  phone: "",
  project_type: "",
  project_details: "",
  budget: "",
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function Req() {
  return (
    <span className="text-brand" aria-hidden="true">
      {" *"}
    </span>
  );
}

function Collapse({ open, children }: { open: boolean; children: ReactNode }) {
  return (
    <div
      className={cn(
        "grid transition-[grid-template-rows,opacity] duration-500 ease-out motion-reduce:transition-none",
        open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0",
      )}
    >
      <div inert={!open} className="min-h-0 space-y-5 overflow-hidden px-px">
        {children}
      </div>
    </div>
  );
}

function EnquiryFormBody({
  idPrefix,
  modal,
  preset = null,
  onStatusChange,
}: {
  idPrefix: string;
  modal: boolean;
  preset?: EnquiryPreset | null;
  onStatusChange?: (status: Status) => void;
}) {
  const p = idPrefix;
  // The inline form starts compact (name, business, email) and expands on first click.
  const progressive = !modal;
  const [expanded, setExpanded] = useState(!progressive);
  const [form, setForm] = useState<FormState>(() =>
    preset ? { ...EMPTY_FORM, project_type: preset.service } : EMPTY_FORM,
  );
  // Fixed-price packages already state the price, so we don't ask for a budget.
  const askBudget = !preset?.price;
  const [status, setStatusState] = useState<Status>("idle");
  const setStatus = (s: Status) => {
    setStatusState(s);
    onStatusChange?.(s);
  };
  const [formError, setFormError] = useState<string | null>(null);

  function update<K extends keyof FormState>(key: K, value: FormState[K]) {
    setForm((f) => ({ ...f, [key]: value }));
  }

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status === "submitting") return;
    if (progressive && !expanded) {
      // Enter pressed on the compact form: reveal the rest instead of validating.
      setExpanded(true);
      return;
    }

    if (!form.name.trim() || !form.project_type || !form.project_details.trim()) {
      setFormError("Please fill in your name, what you need, and a short description.");
      return;
    }
    if (!form.email.trim() && !form.phone.trim()) {
      setFormError("Add at least one way to reach you — email or phone.");
      return;
    }
    if (form.email.trim() && !EMAIL_PATTERN.test(form.email.trim())) {
      setFormError("Please enter a valid email address.");
      return;
    }

    setFormError(null);

    const addons = preset?.addons?.join(", ");
    const budget = askBudget ? form.budget : "";
    const payload = {
      ...form,
      budget,
      ...(preset?.price ? { package_price: preset.price } : {}),
      ...(addons ? { addons } : {}),
      source: preset ? `Pricing: ${preset.service}` : "General enquiry",
    };

    setStatus("submitting");
    try {
      const res = await fetch(ENQUIRY_FORMSPREE_ENDPOINT, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(payload),
      });
      setStatus(res.ok ? "success" : "error");
    } catch {
      setStatus("error");
    }
  }

  return (
    <>
      {status === "success" ? (
        <div className="flex flex-col items-start gap-6">
          <p
            id={modal ? ENQUIRY_MODAL_DESCRIPTION_ID : undefined}
            className="text-sm leading-relaxed text-muted-foreground"
          >
            We've received your project details and will get back to you, typically within one
            business day.
          </p>
        </div>
      ) : (
        <form onSubmit={handleSubmit} noValidate className="space-y-5">
          <p
            id={modal ? ENQUIRY_MODAL_DESCRIPTION_ID : undefined}
            className="-mt-1 text-sm leading-relaxed text-muted-foreground"
          >
            Tell us a little about your business and what you want to improve. We'll get back to you
            to discuss the right approach.
          </p>

          {preset && (
            <div className="rounded-md border border-border bg-ivory-2 px-4 py-3">
              <span className="label-mono text-muted-foreground">Selected service</span>
              <div className="mt-1 flex flex-wrap items-baseline justify-between gap-x-3">
                <span className="text-sm font-medium">{preset.service}</span>
                {preset.price && (
                  <span className="font-mono text-sm font-bold">{preset.price}</span>
                )}
              </div>
              {preset.addons && preset.addons.length > 0 && (
                <p className="mt-1 text-xs text-muted-foreground">
                  Add-ons: {preset.addons.join(", ")}
                </p>
              )}
            </div>
          )}

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-1.5">
              <Label htmlFor={`${p}-name`}>
                Name
                <Req />
              </Label>
              <Input
                id={`${p}-name`}
                value={form.name}
                onChange={(e) => update("name", e.target.value)}
                placeholder="Your name"
                className="h-11"
                required
                aria-required="true"
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor={`${p}-business`}>
                Business / Company{" "}
                <span className="font-normal text-muted-foreground/70">(optional)</span>
              </Label>
              <Input
                id={`${p}-business`}
                value={form.business}
                onChange={(e) => update("business", e.target.value)}
                placeholder="Your business name"
                className="h-11"
              />
            </div>
          </div>

          {progressive ? (
            <div className="space-y-1.5">
              <Label htmlFor={`${p}-email`}>Email</Label>
              <Input
                id={`${p}-email`}
                type="email"
                value={form.email}
                onChange={(e) => update("email", e.target.value)}
                placeholder="you@company.com"
                className="h-11"
              />
            </div>
          ) : (
            <div className="space-y-2">
              <div className="flex flex-wrap items-baseline justify-between gap-x-2">
                <span className="text-sm font-medium">
                  How can we reach you?
                  <Req />
                </span>
                <span id={`${p}-contact-hint`} className="text-xs text-muted-foreground">
                  Email or phone — at least one
                </span>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-1.5">
                  <Label htmlFor={`${p}-email`} className="text-xs text-muted-foreground">
                    Email
                  </Label>
                  <Input
                    id={`${p}-email`}
                    type="email"
                    value={form.email}
                    onChange={(e) => update("email", e.target.value)}
                    placeholder="you@company.com"
                    className="h-11"
                    aria-describedby={`${p}-contact-hint`}
                  />
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor={`${p}-phone`} className="text-xs text-muted-foreground">
                    Phone / WhatsApp
                  </Label>
                  <Input
                    id={`${p}-phone`}
                    type="tel"
                    value={form.phone}
                    onChange={(e) => update("phone", e.target.value)}
                    placeholder="Your phone number"
                    className="h-11"
                    aria-describedby={`${p}-contact-hint`}
                  />
                </div>
              </div>
            </div>
          )}

          <Collapse open={expanded}>
            {progressive && (
              <div className="space-y-1.5">
                <Label htmlFor={`${p}-phone`}>
                  Phone / WhatsApp{" "}
                  <span className="font-normal text-muted-foreground/70">
                    (email or phone — at least one)
                  </span>
                </Label>
                <Input
                  id={`${p}-phone`}
                  type="tel"
                  value={form.phone}
                  onChange={(e) => update("phone", e.target.value)}
                  placeholder="Your phone number"
                  className="h-11"
                />
              </div>
            )}

            {!preset && (
              <div className="space-y-1.5">
                <Label htmlFor={`${p}-project-type`}>
                  What do you need?
                  <Req />
                </Label>
                <Select value={form.project_type} onValueChange={(v) => update("project_type", v)}>
                  <SelectTrigger id={`${p}-project-type`} aria-required="true" className="h-11">
                    <SelectValue placeholder="Select an option" />
                  </SelectTrigger>
                  <SelectContent>
                    {PROJECT_TYPES.map((t) => (
                      <SelectItem key={t} value={t}>
                        {t}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            )}

            <div className="space-y-1.5">
              <Label htmlFor={`${p}-details`}>
                Tell us about the project
                <Req />
              </Label>
              <Textarea
                id={`${p}-details`}
                value={form.project_details}
                onChange={(e) => update("project_details", e.target.value)}
                placeholder="What are you trying to build, improve or automate?"
                className="min-h-[100px]"
                required
                aria-required="true"
              />
            </div>

            {askBudget && (
              <div className="space-y-1.5">
                <Label htmlFor={`${p}-budget`}>
                  Budget <span className="font-normal text-muted-foreground/70">(optional)</span>
                </Label>
                <Select value={form.budget} onValueChange={(v) => update("budget", v)}>
                  <SelectTrigger id={`${p}-budget`} className="h-11">
                    <SelectValue placeholder="Select a range" />
                  </SelectTrigger>
                  <SelectContent>
                    {BUDGETS.map((b) => (
                      <SelectItem key={b} value={b}>
                        {b}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            )}
          </Collapse>

          {(formError ?? status === "error") && (
            <p role="alert" className="text-sm text-warn">
              {formError ?? "Something went wrong while sending your enquiry. Please try again."}
            </p>
          )}

          <button
            type={progressive && !expanded ? "button" : "submit"}
            onClick={progressive && !expanded ? () => setExpanded(true) : undefined}
            disabled={status === "submitting"}
            className="group inline-flex w-full items-center justify-center gap-2 rounded-md bg-brand px-5 py-3 text-sm font-medium text-primary-foreground transition-transform hover:-translate-y-0.5 hover:brightness-95 disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:translate-y-0"
          >
            {status === "submitting" ? (
              "Sending…"
            ) : (
              <>
                Send project enquiry
                <span className="transition-transform group-hover:translate-x-0.5">→</span>
              </>
            )}
          </button>

          {!progressive && (
            <>
              <div className="flex items-center gap-3 pt-1">
                <span className="h-px flex-1 bg-border" />
                <span className="label-mono text-muted-foreground">or reach us directly</span>
                <span className="h-px flex-1 bg-border" />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-md border border-input px-4 py-2.5 text-sm font-medium transition-colors hover:bg-ivory-3"
                >
                  <SiWhatsapp className="size-4 text-live" />
                  WhatsApp
                </a>
                <a
                  href={CALL_URL}
                  className="inline-flex items-center justify-center gap-2 rounded-md border border-input px-4 py-2.5 text-sm font-medium transition-colors hover:bg-ivory-3"
                >
                  <Phone className="size-4" />
                  Call
                </a>
              </div>
            </>
          )}
        </form>
      )}
    </>
  );
}

export { EnquiryFormBody };

export function InlineEnquiryForm() {
  return (
    <div className="rounded-xl border border-border bg-ivory p-6 text-ink shadow-panel sm:p-8">
      <EnquiryFormBody idPrefix="contact" modal={false} />
    </div>
  );
}
