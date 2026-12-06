"use client";

import { InputBlock, type InputColor, type InputVariant } from "@/components/custom/blocks/InputBlock";
import { AtSignIcon, MailIcon, MapPinIcon, SearchIcon, UserIcon } from "@/components/custom/ui/animated-icons";
import { useState } from "react";

const CITIES = [
  "Amsterdam", "Athens", "Auckland", "Bangkok", "Barcelona", "Berlin",
  "Buenos Aires", "Cape Town", "Chicago", "Copenhagen", "Dhaka", "Dubai",
  "Dublin", "Hong Kong", "Istanbul", "Kuala Lumpur", "Lisbon", "London",
  "Los Angeles", "Madrid", "Melbourne", "Mexico City", "Mumbai", "New Delhi",
  "New York", "Oslo", "Paris", "Prague", "Rome", "San Francisco", "Santiago",
  "São Paulo", "Seoul", "Singapore", "Stockholm", "Sydney", "Tokyo", "Toronto",
  "Vancouver", "Vienna", "Zurich",
];

function Validation({ color }: { color: InputColor }) {
  const [email, setEmail] = useState("sam@");
  const invalid = email.length > 0 && !/^\S+@\S+\.\S+$/.test(email);

  return (
    <InputBlock
      type="email"
      color={color}
      label="Work email"
      placeholder="you@company.com"
      leftIcon={<AtSignIcon />}
      value={email}
      onChange={(e) => setEmail(e.target.value)}
      error={invalid ? "Enter a full address, like sam@acme.com" : undefined}
      helperText="We only use it to send the invite."
      showCount
      maxLength={40}
    />
  );
}

function Autocomplete({ color }: { color: InputColor }) {
  const [city, setCity] = useState("");

  return (
    <InputBlock
      color={color}
      label="Destination"
      placeholder="Type a city…"
      leftIcon={<MapPinIcon />}
      value={city}
      onChange={(e) => setCity(e.target.value)}
      suggestions={CITIES}
      onSuggestionSelect={(value) => console.log("Picked", value)}
    />
  );
}

export default function InputDemo({
  variant = "default",
  color = "primary",
  example,
}: {
  variant?: InputVariant;
  color?: InputColor;
  example?: "validation" | "search" | "autocomplete";
}) {
  return (
    <div className="w-full">
      <div
        className={`mx-auto w-full max-w-md p-4 sm:p-6 md:p-8 ${
          example === "autocomplete" ? "min-h-[22rem]" : ""
        }`}
      >
        {example === "validation" ? (
          <Validation color={color} />
        ) : example === "autocomplete" ? (
          <Autocomplete color={color} />
        ) : example === "search" ? (
          <InputBlock
            type="search"
            color={color}
            placeholder="Search components…"
            aria-label="Search components"
            leftIcon={<SearchIcon />}
            rightIcon={
              <kbd className="hidden rounded-md bg-muted px-1.5 py-0.5 font-sans text-[11px] text-muted-foreground sm:inline">
                ⌘K
              </kbd>
            }
            clearable
          />
        ) : variant === "password-strength" ? (
          <InputBlock
            variant="password-strength"
            color={color}
            label="New password"
            placeholder="Create a password"
          />
        ) : variant === "floating" ? (
          <InputBlock variant="floating" color={color} type="email" label="Email address" leftIcon={<MailIcon />} />
        ) : variant === "soft" ? (
          <InputBlock
            variant="soft"
            color={color}
            label="Full name"
            placeholder="Jane Cooper"
            leftIcon={<UserIcon />}
            helperText="As it appears on your ID."
          />
        ) : (
          <InputBlock
            color={color}
            type="email"
            label="Email address"
            placeholder="you@company.com"
            leftIcon={<MailIcon />}
            helperText="We'll never share it."
          />
        )}
      </div>
    </div>
  );
}
