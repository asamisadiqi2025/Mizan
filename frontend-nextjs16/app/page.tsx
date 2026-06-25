"use client";

import { KpiCard } from "@/components/kpi-card";
import { StatusBadge } from "@/components/status-badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Store, Users, FileText, Wallet, TrendingDown, TrendingUp,
  AlertTriangle, Landmark, Receipt, Clock,
} from "lucide-react";
import {
  locations, renters, contracts, rentInvoices, rentPayments, utilityInvoices,
  expenses, miscIncome, accounts, notifications,
} from "@/lib/mock-data";
import { formatCurrency, formatNumber, formatJalaliDate } from "@/lib/persian";
import {
  ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid,
  LineChart, Line, PieChart, Pie, Cell, Legend,
} from "recharts";

// export const Route = createFileRoute("/")({ component: Dashboard });

const  Home= ()=> {
  const totalShops = locations.length;
  const activeShops = locations.filter(l => l.current_status === "active").length;
  const vacantShops = locations.filter(l => l.current_status === "vacant").length;
  const repairShops = locations.filter(l => l.current_status === "under_repair").length;
  const blockedShops = locations.filter(l => l.current_status === "blocked").length;
  const activeRenters = renters.filter(r => r.status === "active").length;
  const activeContracts = contracts.filter(c => c.status === "active").length;
  const expiringContracts = contracts.filter(c => {
    if (c.status !== "active") return false;
    const days = (new Date(c.end_date).getTime() - Date.now()) / 86400000;
    return days < 60 && days > 0;
  }).length;

  const monthInvoices = rentInvoices.filter(i => {
    const d = new Date(i.billing_period_start);
    const now = new Date();
    return d.getMonth() === now.getMonth() && d.getFullYear() === now.getFullYear();
  });
  const expectedRent = rentInvoices.slice(0, 22).reduce((s, i) => s + i.total_due, 0);
  const collectedRent = rentInvoices.reduce((s, i) => s + i.amount_paid, 0);
  const remainingRent = rentInvoices.reduce((s, i) => s + i.remaining_amount, 0);
  const totalDebt = remainingRent;
  const unpaidUtilities = utilityInvoices.filter(u => u.status !== "paid").reduce((s, u) => s + u.remaining_amount, 0);
  const monthExpenses = expenses.filter(e => e.approval_status === "approved").reduce((s, e) => s + e.amount, 0);
  const monthIncome = miscIncome.reduce((s, i) => s + i.amount, 0);
  const profit = collectedRent + monthIncome - monthExpenses;
  const totalBalance = accounts.filter(a => a.currency === "AFN").reduce((s, a) => s + a.current_balance, 0);
  const pendingPayments = rentPayments.filter(p => p.approval_status === "pending").length;

  // Charts data
  const monthlyTrend = [
    { month: "حمل", expected: 380000, collected: 350000 },
    { month: "ثور", expected: 380000, collected: 365000 },
    { month: "جوزا", expected: 390000, collected: 340000 },
    { month: "سرطان", expected: 390000, collected: 380000 },
    { month: "اسد", expected: 400000, collected: 355000 },
    { month: "سنبله", expected: 400000, collected: 290000 },
  ];

  const invoiceStatus = [
    { name: "پرداخت شده", value: rentInvoices.filter(i => i.status === "paid").length, color: "oklch(0.58 0.16 155)" },
    { name: "قسمتی", value: rentInvoices.filter(i => i.status === "partial").length, color: "oklch(0.72 0.16 70)" },
    { name: "پرداخت نشده", value: rentInvoices.filter(i => i.status === "unpaid").length, color: "oklch(0.58 0.22 25)" },
    { name: "معوقه", value: rentInvoices.filter(i => i.status === "overdue").length, color: "oklch(0.5 0.2 15)" },
  ];

  const occupancy = [
    { name: "فعال", value: activeShops, color: "oklch(0.58 0.16 155)" },
    { name: "خالی", value: vacantShops, color: "oklch(0.7 0.02 240)" },
    { name: "تعمیر", value: repairShops, color: "oklch(0.72 0.16 70)" },
    { name: "مسدود", value: blockedShops, color: "oklch(0.58 0.22 25)" },
  ];

  const expenseByCat = [
    { name: "معاش", value: 85000 },
    { name: "تیل", value: 42000 },
    { name: "ترمیم", value: 35000 },
    { name: "صفایی", value: 18000 },
    { name: "امنیت", value: 60000 },
    { name: "تجهیزات", value: 25000 },
  ];

  const topDebtors = rentInvoices
    .filter(i => i.remaining_amount > 0)
    .sort((a, b) => b.remaining_amount - a.remaining_amount)
    .slice(0, 5);

  const recentTx = rentPayments.slice(0, 6);
  const expiringList = contracts.filter(c => c.status === "active").slice(0, 5);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold">داشبورد مدیریتی</h1>
          <p className="text-sm text-muted-foreground">نمای کلی وضعیت مالی و عملیاتی مارکت گالریا</p>
        </div>
        <div className="text-sm text-muted-foreground">
          امروز: {formatJalaliDate(new Date())}
        </div>
      </div>

      {/* KPI row 1 - operational */}
      <div className="grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-6">
        <KpiCard title="کل دکان‌ها" value={formatNumber(totalShops)} icon={Store} tone="primary" />
        <KpiCard title="دکان‌های فعال" value={formatNumber(activeShops)} icon={Store} tone="success" hint={`${Math.round(activeShops/totalShops*100)}٪ اشغال`} />
        <KpiCard title="دکان‌های خالی" value={formatNumber(vacantShops)} icon={Store} tone="info" />
        <KpiCard title="در حال تعمیر" value={formatNumber(repairShops)} icon={Store} tone="warning" />
        <KpiCard title="مستاجرین فعال" value={formatNumber(activeRenters)} icon={Users} tone="default" />
        <KpiCard title="قراردادهای فعال" value={formatNumber(activeContracts)} icon={FileText} tone="default" hint={`${formatNumber(expiringContracts)} نزدیک ختم`} />
      </div>

      {/* KPI row 2 - financial */}
      <div className="grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-5">
        <KpiCard title="کرایه قابل دریافت ماه" value={formatCurrency(expectedRent)} icon={Receipt} tone="gold" />
        <KpiCard title="کرایه دریافت‌شده" value={formatCurrency(collectedRent)} icon={Wallet} tone="success" />
        <KpiCard title="باقیمانده کرایه" value={formatCurrency(remainingRent)} icon={Clock} tone="warning" />
        <KpiCard title="بدهکاری کل مستاجرین" value={formatCurrency(totalDebt)} icon={AlertTriangle} tone="destructive" />
        <KpiCard title="بل خدمات پرداخت‌نشده" value={formatCurrency(unpaidUtilities)} icon={AlertTriangle} tone="warning" />
      </div>

      {/* KPI row 3 - results */}
      <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
        <KpiCard title="مصارف این ماه" value={formatCurrency(monthExpenses)} icon={TrendingDown} tone="destructive" />
        <KpiCard title="عواید متفرقه" value={formatCurrency(monthIncome)} icon={TrendingUp} tone="info" />
        <KpiCard title="سود تقریبی" value={formatCurrency(profit)} icon={TrendingUp} tone={profit >= 0 ? "success" : "destructive"} />
        <KpiCard title="موجودی بانک و صندوق" value={formatCurrency(totalBalance)} icon={Landmark} tone="primary" hint={`${formatNumber(pendingPayments)} پرداخت در انتظار`} />
      </div>

      {/* Charts row 1 */}
      <div className="grid gap-4 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader><CardTitle>روند کرایه ماهانه (قابل دریافت در برابر دریافت‌شده)</CardTitle></CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={260}>
              <LineChart data={monthlyTrend} margin={{ top: 5, right: 10, left: 10, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="oklch(0.92 0.01 240)" />
                <XAxis dataKey="month" tick={{ fontSize: 12 }} />
                <YAxis tick={{ fontSize: 11 }} tickFormatter={(v) => `${v/1000}K`} />
                <Tooltip contentStyle={{ direction: "rtl", fontSize: 12 }} 
                // formatter={(v: number) => formatCurrency(v)}
                 />
                <Legend wrapperStyle={{ fontSize: 12 }} />
                <Line type="monotone" dataKey="expected" stroke="oklch(0.65 0.16 75)" strokeWidth={2} name="قابل دریافت" />
                <Line type="monotone" dataKey="collected" stroke="oklch(0.42 0.12 195)" strokeWidth={2.5} name="دریافت شده" />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader><CardTitle>وضعیت صورت‌حساب‌ها</CardTitle></CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={260}>
              <PieChart>
                <Pie data={invoiceStatus} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={80} label={(e: any) => formatNumber(e.value)}>
                  {invoiceStatus.map((e, i) => <Cell key={i} fill={e.color} />)}
                </Pie>
                <Tooltip contentStyle={{ direction: "rtl", fontSize: 12 }} />
                <Legend wrapperStyle={{ fontSize: 11 }} />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Charts row 2 */}
      <div className="grid gap-4 lg:grid-cols-2">
        <Card>
          <CardHeader><CardTitle>مصارف بر اساس کتگوری</CardTitle></CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={240}>
              <BarChart data={expenseByCat}>
                <CartesianGrid strokeDasharray="3 3" stroke="oklch(0.92 0.01 240)" />
                <XAxis dataKey="name" tick={{ fontSize: 12 }} />
                <YAxis tick={{ fontSize: 11 }} tickFormatter={(v) => `${v/1000}K`} />
                <Tooltip contentStyle={{ direction: "rtl", fontSize: 12 }}
                //  formatter={(v: number) => formatCurrency(v)} 
                 />
                <Bar dataKey="value" fill="oklch(0.58 0.22 25)" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader><CardTitle>وضعیت اشغال دکان‌ها</CardTitle></CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={240}>
              <PieChart>
                <Pie data={occupancy} dataKey="value" nameKey="name" cx="50%" cy="50%" innerRadius={50} outerRadius={90} label>
                  {occupancy.map((e, i) => <Cell key={i} fill={e.color} />)}
                </Pie>
                <Tooltip contentStyle={{ direction: "rtl", fontSize: 12 }} />
                <Legend wrapperStyle={{ fontSize: 11 }} />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Tables row */}
      <div className="grid gap-4 lg:grid-cols-2">
        <Card>
          <CardHeader><CardTitle>بدهکارترین مستاجرین</CardTitle></CardHeader>
          <CardContent>
            <div className="space-y-2">
              {topDebtors.map((inv) => {
                const r = renters.find(x => x.id === inv.renter_id);
                const loc = locations.find(x => x.id === inv.location_id);
                return (
                  <div key={inv.id} className="flex items-center justify-between rounded-md border p-2.5 text-sm">
                    <div className="min-w-0">
                      <p className="truncate font-medium">{r?.first_name} {r?.last_name}</p>
                      <p className="text-xs text-muted-foreground">{loc?.location_code} • {inv.invoice_number}</p>
                    </div>
                    <div className="text-end">
                      <p className="font-semibold text-destructive tabular-nums">{formatCurrency(inv.remaining_amount)}</p>
                      <StatusBadge status={inv.status} className="mt-1" />
                    </div>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader><CardTitle>قراردادهای نزدیک به ختم</CardTitle></CardHeader>
          <CardContent>
            <div className="space-y-2">
              {expiringList.map((c) => {
                const r = renters.find(x => x.id === c.renter_id);
                const loc = locations.find(x => x.id === c.location_id);
                const days = Math.ceil((new Date(c.end_date).getTime() - Date.now()) / 86400000);
                return (
                  <div key={c.id} className="flex items-center justify-between rounded-md border p-2.5 text-sm">
                    <div className="min-w-0">
                      <p className="truncate font-medium">{c.contract_number}</p>
                      <p className="text-xs text-muted-foreground">{r?.first_name} {r?.last_name} • {loc?.location_code}</p>
                    </div>
                    <div className="text-end">
                      <p className="text-xs text-muted-foreground">{formatJalaliDate(c.end_date)}</p>
                      <p className={`text-xs font-semibold tabular-nums ${days < 30 ? "text-destructive" : "text-warning-foreground"}`}>
                        {formatNumber(days)} روز
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Recent transactions */}
      <Card>
        <CardHeader><CardTitle>پرداخت‌های اخیر</CardTitle></CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b text-xs text-muted-foreground">
                  <th className="p-2 text-right font-medium">رسید</th>
                  <th className="p-2 text-right font-medium">مستاجر</th>
                  <th className="p-2 text-right font-medium">دکان</th>
                  <th className="p-2 text-right font-medium">مبلغ</th>
                  <th className="p-2 text-right font-medium">روش</th>
                  <th className="p-2 text-right font-medium">تاریخ</th>
                  <th className="p-2 text-right font-medium">وضعیت</th>
                </tr>
              </thead>
              <tbody>
                {recentTx.map((p) => {
                  const r = renters.find(x => x.id === p.renter_id);
                  const loc = locations.find(x => x.id === p.location_id);
                  return (
                    <tr key={p.id} className="border-b last:border-0 hover:bg-muted/30">
                      <td className="p-2 font-medium">{p.receipt_number}</td>
                      <td className="p-2">{r?.first_name} {r?.last_name}</td>
                      <td className="p-2 text-muted-foreground">{loc?.location_code}</td>
                      <td className="p-2 font-semibold tabular-nums">{formatCurrency(p.amount_paid)}</td>
                      <td className="p-2 text-xs">{p.payment_method === "cash" ? "نقد" : p.payment_method === "bank_transfer" ? "حواله بانکی" : "حواله"}</td>
                      <td className="p-2 text-xs text-muted-foreground">{formatJalaliDate(p.payment_date)}</td>
                      <td className="p-2"><StatusBadge status={p.approval_status} /></td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}


export default Home;