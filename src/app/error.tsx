"use client";

import { useEffect } from "react";
import { Button, Card } from "@/components/ui/primitives";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("UKBVVN Prototype Error:", error);
  }, [error]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#eef2fb] p-4">
      <Card className="max-w-lg p-8 text-center">
        <h1 className="text-lg font-bold text-[#112169]">
          त्रुटि उत्पन्न हुई / Something Went Wrong
        </h1>
        <p className="mt-2 text-sm text-slate-600">
          {error.message || "An unexpected client error occurred."}
        </p>
        <div className="mt-5 flex justify-center gap-2">
          <Button onClick={() => reset()}>पुनः प्रयास करें / Try Again</Button>
        </div>
      </Card>
    </div>
  );
}
