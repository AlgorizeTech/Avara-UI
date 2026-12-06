"use client";

import Invoice, {
  type InvoiceColor,
  type InvoiceData,
  type InvoiceVariant,
} from "@/components/custom/blocks/Invoice";

const invoiceData: InvoiceData = {
  invoiceNumber: "#4987",
  dateIssued: "13 Mar 2026",
  dateDue: "23 Mar 2026",
  status: "due",
  companyName: "Avara UI",
  tagline: "Crafting next-gen interfaces where code meets design.",
  invoiceTo: {
    name: "Jordan Stevenson",
    company: "Hall-Robbins PLC",
    description: "Design systems and accessible React component architecture for the Hall-Robbins product suite.",
    phone: "+1 (616) 865-4180",
    email: "jordan@hall-robbins.com",
    address: "7777 Mendez Plains, Brooklyn, CA 91905",
  },
  invoiceFrom: {
    name: "Tommy Shelby",
    company: "Operations Director",
  },
  billTo: {
    bankName: "American Bank",
    iban: "ETD95476213874685",
    swift: "BR91905",
  },
  paymentMethod: {
    accountNo: "1234 5678 910",
    accountName: "Avara UI Ltd.",
    branchName: "Brooklyn Main",
  },
  items: [
    {
      item: "Design system architecture",
      description: "Tokenized component library and theme presets",
      unitPrice: "$1,200.00",
      qty: 1,
      total: "$1,200.00",
    },
    {
      item: "Dashboard blocks",
      description: "Responsive layouts, charts and forms",
      unitPrice: "$850.00",
      qty: 2,
      total: "$1,700.00",
    },
    {
      item: "Motion and micro-interactions",
      description: "Blur reveals, sliding pills and scroll timelines",
      unitPrice: "$650.00",
      qty: 1,
      total: "$650.00",
    },
    {
      item: "Accessibility audit",
      description: "WCAG contrast, keyboard paths and dark mode QA",
      unitPrice: "$400.00",
      qty: 1,
      total: "$400.00",
    },
  ],
  subtotal: "$3,950.00",
  discount: "-$200.00",
  tax: "$500.00",
  grandTotal: "$4,250.00",
  salesPerson: "Tommy Shelby",
  note: "Thank you for the opportunity. We would love to work with you again.",
  terms: [
    "Payment is due within 30 days of issue by bank transfer or card.",
    "Delivered source files include a perpetual commercial licence.",
  ],
  signatory: {
    name: "Tommy Shelby",
    title: "Operations Director",
  },
  companyContact: {
    phone: "+1 (123) 456 7891",
    email: "billing@avaraui.com",
    website: "avaraui.com",
    address: "450 South Brand, Brooklyn, CA 91905",
  },
};

export default function InvoiceDemo({
  variant = "default",
  color = "primary",
}: {
  variant?: InvoiceVariant;
  color?: InvoiceColor;
}) {
  return (
    <div className="w-full">
      <div className="mx-auto w-full max-w-4xl p-4 sm:p-6 md:p-8">
        {/* The key resets edit state and replays the arrival when the variant or colour changes. */}
        <Invoice key={`${variant}-${color}`} variant={variant} color={color} invoiceData={invoiceData} />
      </div>
    </div>
  );
}
