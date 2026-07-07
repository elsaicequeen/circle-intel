"use client";

import { Card } from "@/components/ui/card";

export function ErrorCard({ message, onRetry }: { message: string; onRetry: () => void }) {
  return (
    <Card className="p-10 flex flex-col items-center gap-2 text-center border-border">
      <p className="text-sm font-semibold">Couldn&apos;t load data</p>
      <p className="text-xs text-muted-foreground max-w-md">{message}</p>
      <button
        onClick={onRetry}
        className="mt-2 px-4 py-1.5 rounded-full text-[13px] font-medium bg-[#eef1fb] text-[#3752ff] hover:bg-[#e2e7f9] transition-colors cursor-pointer"
      >
        Retry
      </button>
    </Card>
  );
}
