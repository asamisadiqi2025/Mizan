"use client";

import {
  createContext,
  useContext,
  useState,
  ReactNode,
} from "react";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { cn } from "@/lib/utils";

type DialogOptions = {
  title?: string;
  description?: string;
  content?: ReactNode;
  className?: string;
};

type DialogContextType = {
  openDialog: (options: DialogOptions) => void;
  closeDialog: () => void;
};

const DialogContext = createContext<DialogContextType | null>(null);

export function DialogProvider({
  children,
}: {
  children: ReactNode;
}) {
  const [open, setOpen] = useState(false);

  const [dialog, setDialog] = useState<DialogOptions>({
    title: "",
    description: "",
    content: null,
  });

  const openDialog = (options: DialogOptions) => {
    setDialog(options);
    setOpen(true);
  };

  const closeDialog = () => {
    setOpen(false);
  };

  return (
    <DialogContext.Provider
      value={{
        openDialog,
        closeDialog,
      }}
    >
      {children}

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className={cn("sm:max-w-[720px]  overflow-hidden", dialog.className)}>
          {(dialog.title || dialog.description) && (
            <DialogHeader className="px-1 m-2">
              {dialog.title && (
                <DialogTitle>{dialog.title}</DialogTitle>
              )}

              {dialog.description && (
                <DialogDescription>
                  {dialog.description}
                </DialogDescription>
              )}
            </DialogHeader>
          )}

          {dialog.content}
        </DialogContent>
      </Dialog>
    </DialogContext.Provider>
  );
}

export function useDialog() {
  const context = useContext(DialogContext);

  if (!context) {
    throw new Error(
      "useDialog must be used inside DialogProvider"
    );
  }

  return context;
}