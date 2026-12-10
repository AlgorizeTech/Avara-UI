"use client";

import { createContext, useContext } from "react";

/** `card` is a white tray with a step rail; `focus` is one big question per screen. */
export type WizardVariant = "card" | "focus";

export interface WizardContextType {
  variant: WizardVariant;
  /** 1 after moving forward, -1 after moving back. */
  direction: 1 | -1;
  /** 0-based index of the step on screen. */
  currentStep: number;
  /** How many steps have registered themselves. */
  totalSteps: number;
  /** Step labels in index order, as given to each `WizardStep`. */
  steps: string[];
  nextStep: () => void;
  prevStep: () => void;
  goToStep: (index: number) => void;
  /** Called by every `WizardStep`; returns the cleanup. */
  registerStep: (index: number, label: string) => () => void;
}

export const WizardContext = createContext<WizardContextType | null>(null);

export function useWizard() {
  const context = useContext(WizardContext);
  if (!context) {
    throw new Error("Wizard components must be used within a Wizard root.");
  }
  return context;
}
