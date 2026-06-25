import { useState, type ReactNode, type FormEvent } from "react";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";

export function FormDialog({
  trigger, title, description, children, onSubmit, submitLabel = "ذخیره", open: openProp, onOpenChange,
}: {
  trigger?: ReactNode;
  title: string;
  description?: string;
  children: ReactNode | ((close: () => void) => ReactNode);
  onSubmit: (close: () => void) => void | Promise<void>;
  submitLabel?: string;
  open?: boolean;
  onOpenChange?: (v: boolean) => void;
}) {
  const [internal, setInternal] = useState(false);
  const open = openProp ?? internal;
  const setOpen = onOpenChange ?? setInternal;
  const close = () => setOpen(false);

  async function handle(e: FormEvent) {
    e.preventDefault();
    await onSubmit(close);
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      {trigger && <DialogTrigger asChild>{trigger}</DialogTrigger>}
      <DialogContent dir="rtl" className="max-w-2xl">
        <DialogHeader>
          <DialogTitle>{title}</DialogTitle>
          {description && <DialogDescription>{description}</DialogDescription>}
        </DialogHeader>
        <form onSubmit={handle} className="space-y-4">
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {typeof children === "function" ? children(close) : children}
          </div>
          <DialogFooter>
            <Button type="button" variant="outline" onClick={close}>لغو</Button>
            <Button type="submit">{submitLabel}</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
