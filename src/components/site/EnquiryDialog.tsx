import { useState } from "react";
import * as DialogPrimitive from "@radix-ui/react-dialog";
import { X } from "lucide-react";
import { cn } from "@/lib/utils";
import { EnquiryFormBody } from "./EnquiryForm";
import { ENQUIRY_MODAL_DESCRIPTION_ID, type EnquiryPreset } from "./EnquiryModal";

type Status = "idle" | "submitting" | "success" | "error";

export default function EnquiryDialog({
  open,
  onOpenChange,
  preset,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  preset: EnquiryPreset | null;
}) {
  const [status, setStatus] = useState<Status>("idle");

  return (
    <DialogPrimitive.Root
      open={open}
      onOpenChange={(next) => {
        onOpenChange(next);
        if (!next) setStatus("idle");
      }}
    >
      <DialogPrimitive.Portal>
        <DialogPrimitive.Overlay className="fixed inset-0 z-50 bg-ink/45 backdrop-blur-[2px] data-[state=closed]:animate-out data-[state=open]:animate-in data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0" />
        <DialogPrimitive.Content
          aria-describedby={ENQUIRY_MODAL_DESCRIPTION_ID}
          onOpenAutoFocus={(e) => {
            // Let the first field take focus naturally instead of the close button.
            e.preventDefault();
            document.getElementById("enquiry-modal-name")?.focus();
          }}
          className={cn(
            "fixed z-50 flex flex-col overflow-hidden border border-border bg-ivory text-ink shadow-panel",
            "inset-x-0 bottom-0 max-h-[88vh] rounded-t-2xl",
            "sm:inset-x-auto sm:bottom-auto sm:left-1/2 sm:top-1/2 sm:max-h-[85vh] sm:w-[calc(100%-2rem)] sm:max-w-[600px] sm:-translate-x-1/2 sm:-translate-y-1/2 sm:rounded-xl",
            "data-[state=closed]:animate-out data-[state=open]:animate-in data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:slide-out-to-bottom-4 data-[state=open]:slide-in-from-bottom-4 sm:data-[state=closed]:zoom-out-95 sm:data-[state=open]:zoom-in-95 sm:data-[state=closed]:slide-out-to-bottom-0 sm:data-[state=open]:slide-in-from-bottom-0",
          )}
        >
          <div className="flex items-start justify-between gap-4 border-b border-border px-6 pt-6 pb-5 sm:px-8">
            <div>
              <span className="label-mono text-brand">
                {status === "success" ? "Enquiry received" : (preset?.service ?? "Start a project")}
              </span>
              <DialogPrimitive.Title className="headline mt-2 text-[1.4rem] sm:text-[1.7rem]">
                {status === "success"
                  ? "Thanks, we'll be in touch."
                  : "Tell us what you're building."}
              </DialogPrimitive.Title>
            </div>
            <DialogPrimitive.Close
              aria-label="Close"
              className="grid size-8 shrink-0 place-items-center rounded-md text-muted-foreground transition-colors hover:bg-ivory-3 hover:text-ink focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
            >
              <X className="size-4" />
            </DialogPrimitive.Close>
          </div>

          <div className="overflow-y-auto px-6 py-6 sm:px-8">
            <EnquiryFormBody
              key={preset?.service ?? "generic"}
              idPrefix="enquiry-modal"
              modal
              preset={preset}
              onStatusChange={setStatus}
            />
          </div>
        </DialogPrimitive.Content>
      </DialogPrimitive.Portal>
    </DialogPrimitive.Root>
  );
}
