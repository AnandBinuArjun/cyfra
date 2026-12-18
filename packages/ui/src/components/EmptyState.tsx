import React from "react";

export interface EmptyStateProps {
  title: string;
  description: string;
  action?: React.ReactNode;
}

export function EmptyState({ title, description, action }: EmptyStateProps) {
  return (
    <div className="rounded-[12px] border border-dashed border-[#CBD5E1] bg-[#F5F7FA] p-8 text-center">
      <h3 className="text-base font-bold text-[#091426]">{title}</h3>
      <p className="mx-auto mt-2 max-w-md text-sm text-[#475569]">{description}</p>
      {action ? <div className="mt-4 flex justify-center">{action}</div> : null}
    </div>
  );
}
