"use client";

import { BookAppointment } from "@/components/custom/blocks/BookAppointmentBlock";
import { cn } from "@/lib/utils";

const DOCTOR = {
  name: "Dr. Priya Nair, MD",
  shortName: "Dr. Nair",
  specialties: "Cardiology and general internal medicine",
  practice: "Riverside Heart & Medical Group",
  photo:
    "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_687,c_limit/v1790145142/photo-1638202993928-7267aad84c31-1790145143494.jpg",
  photoAlt: "Portrait of Dr. Priya Nair wearing a lab coat and stethoscope",
  summary: "Careful, approachable and plain-spoken about heart care.",
  location: "Brooklyn, NY",
  skills: ["Hypertension", "Heart failure", "Preventive care", "ECG"],
  stats: [
    { label: "Patients", value: 2400, compact: true },
    { label: "Years", value: 14 },
    { label: "Rating", value: 4.8, decimals: 1 },
  ],
};

const SERVICES = [
  { name: "First consultation", description: "A full history, exam and a written plan.", duration: "45 min", price: "From $180", popular: true },
  { name: "Follow-up visit", description: "Review results and adjust treatment.", duration: "30 min", price: "From $110" },
  { name: "ECG and blood pressure review", description: "Same-day tracing, read in the room.", duration: "20 min", price: "From $75" },
  { name: "Video check-in", description: "A short call from home.", duration: "15 min", price: "From $60" },
];

const SLOT_GROUPS = [
  {
    label: "Morning",
    slots: [{ label: "9:00 AM" }, { label: "10:00 AM" }, { label: "11:00 AM", taken: true }],
  },
  {
    label: "Afternoon",
    slots: [{ label: "12:00 PM" }, { label: "1:00 PM" }, { label: "2:00 PM" }, { label: "3:00 PM", taken: true }],
  },
];

export default function BookAppointmentDemo({
  rounded = true,
}: {
  /** Round the page corners, off when it fills the viewport. */
  rounded?: boolean;
}) {
  return (
    <BookAppointment
      practitioner={DOCTOR}
      services={SERVICES}
      slotGroups={SLOT_GROUPS}
      unavailable={(d) => d.getDay() === 0}
      onBook={() => new Promise((resolve) => setTimeout(resolve, 900))}
      className={cn("max-w-6xl", rounded && "rounded-[36px]")}
    />
  );
}
