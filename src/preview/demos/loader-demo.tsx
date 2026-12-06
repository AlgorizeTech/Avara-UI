"use client";

import { LoaderBlock, type LoaderBlockProps } from "@/components/custom/blocks/LoaderBlock";

export default function LoaderDemo(props: LoaderBlockProps) {
  return (
    <div className="w-full">
      <div className="mx-auto flex w-full max-w-md items-center justify-center p-4 sm:p-6 md:p-8">
        <LoaderBlock {...props} />
      </div>
    </div>
  );
}
