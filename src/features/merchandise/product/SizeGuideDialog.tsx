"use client";

import type { Product, SizeChart } from "@/types/merchandise";
import { DialogCloseButton, ShopDialog } from "@/features/merchandise/ui/ShopDialog";
import { TYPE } from "@/features/merchandise/ui/styles";
import { cn } from "@/lib/utils";

/**
 * The size chart for this product's sizes, with how to measure. The numbers
 * are indicative until the manufacturer's chart is in, and it says so.
 */
export function SizeGuideDialog({
  open,
  onClose,
  product,
  chart,
}: {
  open: boolean;
  onClose: () => void;
  product: Product;
  chart: SizeChart;
}) {
  const rows = chart.rows.filter((row) => !product.sizes || product.sizes.includes(row.size));
  const unit = chart.unit ? ` (${chart.unit})` : "";

  return (
    <ShopDialog open={open} onDismiss={onClose} labelledBy="size-guide-title" variant="modal" className="sm:max-w-2xl">
      <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain p-6 sm:p-9">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className={TYPE.label}>{chart.title}</p>
            <h2 id="size-guide-title" className={cn(TYPE.title, "mt-2")}>
              Size guide
            </h2>
            <p className="mt-1.5 text-[0.9rem] text-muted">{product.shortName}</p>
          </div>
          <DialogCloseButton onClick={onClose} label="Close size guide" />
        </div>

        <div className="mt-7 overflow-x-auto rounded-2xl border border-tint/[0.08]">
          <table className="w-full min-w-[20rem] text-left text-[0.9rem]">
            <caption className="sr-only">
              Indicative measurements for the {product.shortName}
              {chart.unit ? `, in ${chart.unit === "cm" ? "centimetres" : chart.unit}` : ""}
            </caption>
            <thead className="bg-tint/[0.035]">
              <tr>
                <th scope="col" className={cn(TYPE.label, "px-5 py-3.5")}>
                  Size
                </th>
                {chart.columns.map((column) => (
                  <th key={column} scope="col" className={cn(TYPE.label, "px-5 py-3.5")}>
                    {column}
                    {unit}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((row) => (
                <tr key={row.size} className="border-t border-tint/[0.07]">
                  <th scope="row" className="px-5 py-3.5 font-display font-semibold text-fg">
                    {row.size}
                  </th>
                  {row.values.map((value, i) => (
                    <td key={i} className="tabular px-5 py-3.5 text-muted">
                      {value}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <h3 className="mt-8 font-display text-[1rem] font-semibold text-fg">How to measure</h3>
        <ul className="mt-3 space-y-2 text-[0.9rem] leading-relaxed text-muted">
          {chart.howToMeasure.map((line) => (
            <li key={line} className="flex gap-3">
              <span aria-hidden className="mt-2.5 size-1 shrink-0 rounded-full bg-orange" />
              {line}
            </li>
          ))}
        </ul>

        <p className="mt-8 rounded-2xl border border-dashed border-tint/[0.12] px-5 py-4 text-[0.82rem] leading-relaxed text-faint">
          Indicative measurements — the final size chart will be confirmed before launch.
        </p>
      </div>
    </ShopDialog>
  );
}
