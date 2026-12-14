import {
  createContext,
  lazy,
  Suspense,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";

// The dialog wrapper (and its Radix Dialog dependency) is split into its own
// chunk, loaded on idle or on first open. The form itself lives in
// EnquiryForm.tsx so its Select/inputs stay out of the main bundle too.
const EnquiryDialog = lazy(() => import("./EnquiryDialog"));

export const ENQUIRY_MODAL_DESCRIPTION_ID = "enquiry-modal-description";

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
