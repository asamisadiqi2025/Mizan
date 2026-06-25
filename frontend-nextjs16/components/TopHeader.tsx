import { Bell, Search, User } from "lucide-react";
import { SidebarTrigger } from "./ui/sidebar";

const TopBar =()=> {
  return (
    <header className="sticky top-0 z-30 flex h-14 items-center gap-3 border-b bg-card/80 px-4 backdrop-blur">
      <SidebarTrigger className="ms-1" />
      <div className="flex flex-1 items-center gap-3">
        <div className="relative hidden max-w-md flex-1 md:flex">
          <Search className="absolute end-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <input
            type="search"
            placeholder="جستجو در سیستم..."
            className="h-9 w-full rounded-md border bg-background pe-9 ps-3 text-sm outline-none focus:ring-2 focus:ring-ring/40"
          />
        </div>
      </div>
      <button className="relative rounded-md p-2 hover:bg-muted">
        <Bell className="h-5 w-5" />
        <span className="absolute end-1.5 top-1.5 h-2 w-2 rounded-full bg-destructive" />
      </button>
      <div className="flex items-center gap-2 rounded-md border bg-background ps-2 pe-1 py-1">
        <div className="text-end leading-tight">
          <p className="text-xs font-semibold">احمد رحمتی</p>
          <p className="text-[10px] text-muted-foreground">Super Admin</p>
        </div>
        <div className="flex h-7 w-7 items-center justify-center rounded-full bg-gradient-primary text-primary-foreground">
          <User className="h-4 w-4" />
        </div>
      </div>
    </header>
  );
}


export default TopBar;