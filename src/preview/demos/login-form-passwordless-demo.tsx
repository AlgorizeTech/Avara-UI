"use client";

import {
  LoginFormPasswordless,
  type LoginFormPasswordlessProps,
} from "@/components/custom/blocks/LoginFormPasswordlessBlock";

export default function LoginFormPasswordlessDemo({
  color = "primary",
  ...props
}: LoginFormPasswordlessProps) {
  // A single card with no ground of its own: render it bare, exactly as the usage code does.
  return <LoginFormPasswordless key={color} color={color} {...props} />;
}
