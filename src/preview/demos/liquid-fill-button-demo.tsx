"use client";

import DeleteButton from "./liquid-fill-button-examples/destructive";
import SaveButton from "./liquid-fill-button-examples/success";

export type LiquidFillButtonExample = "success" | "destructive";

/**
 * Each docs example shows one of the files in ./liquid-fill-button-examples,
 * and its Usage tab is that same file.
 */
export default function LiquidFillButtonDemo({ example = "success" }: { example?: LiquidFillButtonExample }) {
  return example === "destructive" ? <DeleteButton /> : <SaveButton />;
}
