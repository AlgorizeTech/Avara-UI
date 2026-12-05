"use client";

import {
  Dialog,
  DialogBody,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/custom/blocks/DialogBlock";
import { CheckIcon, FileTextIcon } from "@/components/custom/ui/animated-icons";
import { useHoverPill } from "@/lib/animate";
import { useState } from "react";

type Customer = { name: string; email: string };

const CUSTOMERS: Customer[] = [
  { name: "Northwind Traders", email: "ap@northwind.co" },
  { name: "Acme Robotics", email: "billing@acme.dev" },
  { name: "Blue Harbour Studio", email: "hello@blueharbour.io" },
];

const LINES = [
  ["Design sprint, 2 weeks", "$4,800.00"],
  ["Hosting and support", "$240.00"],
  ["Brand guidelines", "$1,200.00"],
];

/** A stable colour per name, so a customer keeps their face everywhere. */
const hue = (name: string) => [...name].reduce((sum, ch) => sum * 31 + ch.charCodeAt(0), 7) % 360;

const Face = ({ name }: { name: string }) => (
  <span
    data-arrive=""
    aria-hidden
    style={{ background: `oklch(0.62 0.15 ${hue(name)})` }}
    className="grid size-9 shrink-0 place-items-center rounded-full text-xs font-medium text-white"
  >
    {name.split(" ").slice(0, 2).map((word) => word[0]).join("")}
  </span>
);

export default function InvoiceDialog() {
  const [customer, setCustomer] = useState<Customer | null>(null);
  const [pickerOpen, setPickerOpen] = useState(false);
  const { containerProps, pillRef } = useHoverPill<HTMLUListElement>();

  return (
    <div className="flex min-h-[620px] w-full items-center justify-center p-4 sm:p-6 md:p-8">
      <Dialog>
        <DialogTrigger>
          <FileTextIcon className="size-4" /> New invoice
        </DialogTrigger>

        <DialogContent>
          <DialogHeader>
            <DialogTitle>New invoice</DialogTitle>
            <DialogDescription>Invoice #1042, due in 14 days.</DialogDescription>
          </DialogHeader>

          <DialogBody className="grid gap-4">
            <div className="flex items-center gap-3 rounded-[1.25rem] bg-[#F7F7F6] p-3 dark:bg-background/50">
              {customer ? (
                <>
                  <Face name={customer.name} />
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-medium text-foreground">{customer.name}</p>
                    <p className="truncate text-xs text-muted-foreground">{customer.email}</p>
                  </div>
                </>
              ) : (
                <p className="min-w-0 flex-1 px-1 text-sm text-muted-foreground">Who is this invoice for?</p>
              )}

              {/* A second Dialog, rendered inside the first one's content. It opens on top,
                  and Escape or the veil only closes the dialog that is on top. */}
              <Dialog open={pickerOpen} onOpenChange={setPickerOpen}>
                <DialogTrigger variant="plain" className="h-9 shrink-0 cursor-pointer rounded-full bg-card px-4 text-sm font-medium text-foreground shadow-[0_1px_2px_rgba(0,0,0,0.06),0_6px_14px_-6px_rgba(0,0,0,0.16)] transition-opacity duration-500 hover:opacity-80 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring">
                  {customer ? "Change" : "Choose customer"}
                </DialogTrigger>

                <DialogContent size="sm">
                  <DialogHeader>
                    <DialogTitle>Select a customer</DialogTitle>
                    <DialogDescription>Saved customers from your last 90 days.</DialogDescription>
                  </DialogHeader>
                  <DialogBody className="pb-4">
                    <ul {...containerProps} className="relative">
                      <span
                        ref={pillRef}
                        aria-hidden
                        className="pointer-events-none absolute left-0 top-0 rounded-2xl bg-foreground/[0.06] opacity-0"
                      />
                      {CUSTOMERS.map((option) => (
                        <li key={option.email} data-pill="" className="relative z-10 rounded-2xl">
                          <button
                            type="button"
                            data-row=""
                            onClick={() => {
                              setCustomer(option);
                              setPickerOpen(false); // closes the picker only
                            }}
                            className="flex w-full cursor-pointer items-center gap-3 rounded-2xl px-2 py-2 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                          >
                            <Face name={option.name} />
                            <span data-arrive="" className="min-w-0 flex-1">
                              <span className="block truncate text-sm font-medium text-foreground">{option.name}</span>
                              <span className="block truncate text-xs text-muted-foreground">{option.email}</span>
                            </span>
                            {customer?.email === option.email && <CheckIcon className="size-4 shrink-0 text-foreground" />}
                          </button>
                        </li>
                      ))}
                    </ul>
                  </DialogBody>
                </DialogContent>
              </Dialog>
            </div>

            <div className="rounded-[1.25rem] bg-[#F7F7F6] p-4 dark:bg-background/50">
              {LINES.map(([label, amount]) => (
                <div key={label} className="flex items-center justify-between py-1.5 text-sm">
                  <span className="text-muted-foreground">{label}</span>
                  <span className="font-medium tabular-nums text-foreground">{amount}</span>
                </div>
              ))}
              <div className="mt-2 flex items-center justify-between border-t border-foreground/10 pt-3 text-sm">
                <span className="font-medium text-foreground">Total due</span>
                <span className="text-base font-semibold tabular-nums text-foreground">$6,240.00</span>
              </div>
            </div>
          </DialogBody>

          <DialogFooter>
            <DialogClose>Save draft</DialogClose>
            <DialogClose variant="primary" disabled={!customer}>
              Send invoice
            </DialogClose>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
