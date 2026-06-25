// import { Card } from "@/components/ui/card";
// import type { ReactNode } from "react";

// export function InfoGrid({
//   title,
//   items,
// }: {
//   title?: string;
//   items: { label: string; value: ReactNode }[];
// }) {
//   return (
//     <Card className="p-5">
//       {title && (
//         <h3 className="mb-4 text-sm font-semibold">
//           {title}
//         </h3>
//       )}

//       <dl className="grid grid-cols-1 gap-x-6 gap-y-3 sm:grid-cols-2 lg:grid-cols-3">
//         {items.map((it, i) => (
//           <div
//             key={i}
//             className="flex flex-col gap-0.5"
//           >
//             <dt className="text-xs text-muted-foreground">
//               {it.label}
//             </dt>

//             <dd className="text-sm font-medium tabular-nums">
//               {it.value ?? "—"}
//             </dd>
//           </div>
//         ))}
//       </dl>
//     </Card>
//   );
// }

// export function FormCard({
//   title,
//   description,
//   children,
//   footer,
// }: {
//   title: string;
//   description?: string;
//   children: ReactNode;
//   footer?: ReactNode;
// }) {
//   return (
//     <Card className="w-full overflow-hidden rounded-xl border bg-background shadow-sm">
//       {/* Header */}
//       <div className="border-b px-6 py-4">
//         <h3 className="text-sm font-semibold">
//           {title}
//         </h3>

//         {description && (
//           <p className="mt-1 text-xs text-muted-foreground">
//             {description}
//           </p>
//         )}
//       </div>

//       {/* Content */}
//       <div className="p-6">
//         {children}
//       </div>

//       {/* Footer */}
//       {footer && (
//         <div className="flex items-center justify-start gap-3 border-t px-6 py-4">
//           {footer}
//         </div>
//       )}
//     </Card>
//   );
// }


import { Card } from "@/components/ui/card";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/* =========================
   INFO GRID (display mode)
========================= */
export function InfoGrid({
  title,
  items,
}: {
  title?: string;
  items: { label: string; value: ReactNode }[];
}) {
  return (
    <Card className="p-5 space-y-4">
      {title && (
        <h3 className="text-sm font-semibold text-foreground">
          {title}
        </h3>
      )}

      <dl className="grid grid-cols-1 gap-x-6 gap-y-4 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((it, i) => (
          <div
            key={i}
            className="flex flex-col gap-1"
          >
            <dt className="text-xs text-muted-foreground">
              {it.label}
            </dt>

            <dd className="text-sm font-medium text-foreground tabular-nums">
              {it.value ?? "—"}
            </dd>
          </div>
        ))}
      </dl>
    </Card>
  );
}

/* =========================
   FORM CARD (modal / forms)
========================= */
export function FormCard({
  title,
  description,
  children,
  footer,
  footerAlign = "end",
}: {
  title: string;
  description?: string;
  children: ReactNode;
  footer?: ReactNode;

  // 👇 خیلی مهم برای reuse
  footerAlign?: "start" | "center" | "end" | "between";
}) {
  return (
    <Card className="w-full overflow-hidden rounded-xl border bg-background shadow-sm">
      
      {/* HEADER */}
      <div className="border-b px-6 py-4">
        <h3 className="text-sm font-semibold text-foreground">
          {title}
        </h3>

        {description && (
          <p className="mt-1 text-xs text-muted-foreground">
            {description}
          </p>
        )}
      </div>

      {/* CONTENT */}
      <div className="p-6">
        {children}
      </div>

      {/* FOOTER */}
      {footer && (
        <div
          className={cn(
            "flex items-center gap-3 border-t px-6 py-4",
            footerAlign === "end" && "justify-end",
            footerAlign === "start" && "justify-start",
            footerAlign === "center" && "justify-center",
            footerAlign === "between" && "justify-between"
          )}
        >
          {footer}
        </div>
      )}
    </Card>
  );
}