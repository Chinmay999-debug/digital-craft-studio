import {
  createContext,
  lazy,
  Suspense,
  useCallback,
  useContext,
  useEffect,
  useState,
  type FormEvent,
  type ReactNode,
} from "react";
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

// The dialog wrapper (and its Radix Dialog dependency) is split into its own
// chunk, loaded on idle or on first open. Keeps ~17 KB (gz) off the main bundle.
const EnquiryDialog = lazy(() => import("./EnquiryDialog"));

export const ENQUIRY_FORMSPREE_ENDPOINT = "https://formspree.io/f/mgawznvr";
export const ENQUIRY_MODAL_DESCRIPTION_ID = "enquiry-modal-description";

const WHATSAPP_NUMBER = "917425044822";
const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}`;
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

/**
 * Opens the form for a specific service (e.g. from a pricing card).
 * - `price` set (fixed-price package): the service and budget questions are hidden.
 * - `price` unset (e.g. Custom software): the service question is hidden, budget is asked.
 * With no preset the generic form is shown unchanged.
 */
export type EnquiryPreset = {
  service: string;
  price?: string;
  addons?: string[];
};

function buildWhatsAppUrl(fields: [string, string | undefined][]) {
  const lines = fields.filter(([, v]) => v && v.trim()).map(([k, v]) => `*${k}:* ${v!.trim()}`);
  const text = ["*New project enquiry (startupsetup.in)*", "", ...lines].join("\n");
  return `${WHATSAPP_URL}?text=${encodeURIComponent(text)}`;
}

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

type OpenEnquiry = (preset?: EnquiryPreset) => void;

const EnquiryModalContext = createContext<OpenEnquiry | null>(null);

export function useEnquiryModal() {
  const openModal = useContext(EnquiryModalContext);
  if (!openModal) {
    throw new Error("useEnquiryModal must be used within an EnquiryModalProvider");
  }
  return openModal;
}

export function EnquiryModalProvider({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  // Mount the dialog chunk only after first open OR when the browser is idle,
  // whichever comes first. Keeps Radix Dialog + its deps out of the critical path.
  const [mountDialog, setMountDialog] = useState(false);
  const [preset, setPreset] = useState<EnquiryPreset | null>(null);
  const openModal = useCallback<OpenEnquiry>((next) => {
    // Guard against a click event being passed straight through as the preset.
    setPreset(next && typeof next.service === "string" ? next : null);
    setMountDialog(true);
    setOpen(true);
  }, []);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const win = window as Window & {
      requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
      cancelIdleCallback?: (handle: number) => void;
    };
    const schedule = win.requestIdleCallback
      ? (cb: () => void) => win.requestIdleCallback!(cb, { timeout: 2500 })
      : (cb: () => void) => window.setTimeout(cb, 1500);
    const cancel = win.cancelIdleCallback
      ? (id: number) => win.cancelIdleCallback!(id)
      : (id: number) => window.clearTimeout(id);
    const id = schedule(() => setMountDialog(true));
    return () => cancel(id as number);
  }, []);

  return (
    <EnquiryModalContext.Provider value={openModal}>
      {children}
      {mountDialog ? (
        <Suspense fallback={null}>
          <EnquiryDialog open={open} onOpenChange={setOpen} preset={preset} />
        </Suspense>
      ) : null}
    </EnquiryModalContext.Provider>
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
  const [whatsappUrl, setWhatsappUrl] = useState(WHATSAPP_URL);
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

    // Send the enquiry to WhatsApp as a pre-filled message. Opened synchronously
    // inside the submit handler so popup blockers allow it.
    const waUrl = buildWhatsAppUrl([
      ["Name", form.name],
      ["Business", form.business],
      ["Email", form.email],
      ["Phone", form.phone],
      ["Service", form.project_type],
      ["Package price", preset?.price],
      ["Add-ons", addons],
      ["Budget", budget],
      ["Details", form.project_details],
    ]);
    setWhatsappUrl(waUrl);
    window.open(waUrl, "_blank", "noopener,noreferrer");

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
            We've received your project details and opened WhatsApp with them filled in. Tap send in
            WhatsApp so it reaches us directly. We typically reply within one business day.
          </p>
          <div className="flex flex-wrap items-center gap-3">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noreferrer"
              className="group inline-flex items-center gap-2 rounded-md bg-brand px-5 py-2.5 text-sm font-medium text-primary-foreground transition-transform hover:-translate-y-0.5"
            >
              <SiWhatsapp className="size-4" />
              Send details on WhatsApp
            </a>
          </div>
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
            className="group inline-flex w-full items-center justify-center gap-2 rounded-md bg-whatsapp px-5 py-3 text-sm font-medium text-white transition-transform hover:-translate-y-0.5 hover:brightness-95 disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:translate-y-0"
          >
            {status === "submitting" ? (
              "Sending…"
            ) : (
              <>
                Send project enquiry
                {progressive ? (
                  <SiWhatsapp className="size-4" />
                ) : (
                  <span className="transition-transform group-hover:translate-x-0.5">→</span>
                )}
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
