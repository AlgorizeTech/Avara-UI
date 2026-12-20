"use client";

import {
  RegisterFormStepped,
  type RegisterFormSteppedProps,
} from "@/components/custom/blocks/RegisterFormSteppedBlock";

export default function RegisterFormSteppedDemo({
  color = "primary",
  ...props
}: RegisterFormSteppedProps) {
  // A single card with no ground of its own: render it bare, exactly as the usage code does.
  return <RegisterFormStepped key={color} color={color} {...props} />;
}
