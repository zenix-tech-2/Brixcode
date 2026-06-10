import { type ReactNode } from "react";
import { useRouter } from "../lib/router";
import { useAuth } from "../lib/auth";
import {
  HomeIcon, SearchIcon, LibraryIcon, StoreIcon, BrandLogo,
  WalletIcon, CardIcon, ArrowDownIcon, ArrowUpIcon, DollarIcon,
  AgentIcon, TrophyIcon, ShieldIcon, TicketIcon, BookIcon, MegaphoneIcon,
  CompanyIcon, TermsIcon, ShieldIcon as ShieldIcon2, AgentIcon as AgentIcon2,
  SettingsIcon, BellIcon, ChevronRightIcon, CloseIcon,
} from "./Icons";

const IconMap: Record<string, (p: { className?: string }) => ReactNode> = {
  Home: HomeIcon, Explore: SearchIcon, Library: LibraryIcon, Store: StoreIcon, Designer: BrandLogo,
  Deposit: CardIcon, Transactions: DollarIcon, Withdraw: ArrowUpIcon, Payouts: WalletIcon, Orders: ArrowDownIcon,
  Agent: AgentIcon, Leaderboard: TrophyIcon, Admin: ShieldIcon,
  Support: TicketIcon, HowTo: BookIcon, Announce: MegaphoneIcon, About: CompanyIcon, Terms: TermsIcon, Privacy: ShieldIcon2,
  Profile: AgentIcon2, Settings: SettingsIcon, Notifications: BellIcon,
};

export default function Drawer({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { navigate } = useRouter();
  const { profile, signOut } = useAuth();

  const sections: { label: string; items: { key: string; label: string; to: string }[] }[] = [
    { label: "Main", items: [
      { key: "Home", label: "Home", to: "/" },
      { key: "Explore", label: "Explore", to: "/explore" },
      { key: "Library", label: "Library", to: "/library" },
      { key: "Store", label: "Creator Studio", to: "/sell" },
      { key: "Designer", label: "Store Designer", to: "/store-designer" },
    ] },
    { label: "Wallet & History", items: [
      { key: "Deposit", label: "Deposit", to: "/deposit" },
      { key: "Transactions", label: "Transactions", to: "/transactions" },
      { key: "Withdraw", label: "Withdraw", to: "/withdraw" },
      { key: "Payouts", label: "Payouts", to: "/payouts" },
      { key: "Orders", label: "Orders", to: "/orders" },
    ] },
    { label: "Community", items: [
      { key: "Agent", label: "Agent Status", to: "/agent" },
      { key: "Leaderboard", label: "Leaderboard", to: "/leaderboard" },
      ...(profile?.role === "admin" ? [{ key: "Admin", label: "Admin", to: "/admin" }] : []),
    ] },
    { label: "Help & Info", items: [
      { key: "Support", label: "Support", to: "/support" },
      { key: "HowTo", label: "How It Works", to: "/how-it-works" },
      { key: "Announce", label: "Announcements", to: "/announcements" },
      { key: "About", label: "About", to: "/page/about" },
      { key: "Terms", label: "Terms", to: "/page/terms" },
      { key: "Privacy", label: "Privacy", to: "/page/privacy" },
    ] },
    { label: "Account", items: [
      { key: "Profile", label: "Profile", to: "/profile" },
      { key: "Settings", label: "Settings", to: "/account" },
      { key: "Notifications", label: "Notifications", to: "/notifications" },
    ] },
  ];

  function go(to: string) { onClose(); navigate(to); }

  if (!open) return null;
  return (
    <div className="fixed inset-0 z-[100]">
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose} />
      <div className="animate-slide absolute left-0 top-0 h-full w-80 max-w-[85vw] overflow-y-auto" style={{ background: "#0d1117", borderRight: "1px solid #21262d" }}>
        {/* header */}
        <div className="flex items-center gap-3 p-4" style={{ borderBottom: "1px solid #21262d" }}>
          {profile?.avatar_url ? (
            <img src={profile.avatar_url} className="h-10 w-10 rounded-full object-cover" style={{ boxShadow: "0 0 0 2px #14b8a6" }} alt="" />
          ) : (
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-teal-500 to-emerald-500 text-white">
              <AgentIcon className="h-5 w-5" />
            </div>
          )}
          <div className="flex-1 min-w-0">
            <p className="truncate text-sm font-bold text-[#e6edf3]">{profile?.full_name || profile?.username || "User"}</p>
            <p className="truncate text-xs text-[#8b949e]">{profile?.email}</p>
          </div>
          <button onClick={onClose} className="rounded-lg p-2 text-[#8b949e] hover:bg-[#161b22]">
            <CloseIcon className="h-4 w-4" />
          </button>
        </div>

        {/* balance */}
        <div className="mx-4 mt-4 rounded-xl p-3 text-center" style={{ background: "linear-gradient(135deg, rgba(20,184,166,.15), rgba(16,185,129,.05))", border: "1px solid rgba(20,184,166,.25)" }}>
          <p className="text-[10px] font-bold uppercase tracking-wide text-[#8b949e]">Wallet Balance</p>
          <p className="text-xl font-black text-teal-400">${(profile?.balance || 0).toFixed(2)}</p>
        </div>

        {/* sections */}
        <div className="mt-3 space-y-4 pb-20 px-3">
          {sections.map((sec) => (
            <div key={sec.label}>
              <p className="mb-1.5 px-2 text-[10px] font-bold uppercase tracking-wider text-[#8b949e]">{sec.label}</p>
              <div className="space-y-0.5">
                {sec.items.map((item) => {
                  const Icon = IconMap[item.key] || HomeIcon;
                  return (
                    <button
                      key={item.to}
                      onClick={() => go(item.to)}
                      className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-semibold text-[#e6edf3] transition hover:bg-[#161b22]"
                    >
                      <Icon className="h-5 w-5 text-teal-400" />
                      <span className="flex-1 text-left">{item.label}</span>
                      <ChevronRightIcon className="h-4 w-4 text-[#8b949e]" />
                    </button>
                  );
                })}
              </div>
            </div>
          ))}

          <button onClick={() => { signOut(); go("/"); }} className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-semibold text-rose-400 transition hover:bg-rose-500/10" style={{ border: "1px solid #21262d" }}>
            <CloseIcon className="h-5 w-5" /> Sign out
          </button>
        </div>
      </div>
    </div>
  );
}
