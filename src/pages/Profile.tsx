import { useEffect, useState } from "react";
import { useRouter } from "../lib/router";
import { useAuth } from "../lib/auth";
import { useToast } from "../lib/toast";
import { uploadFile } from "../lib/data";
import { CopyIcon, CheckIcon, ChevronRightIcon, CardIcon, DollarIcon, CameraIcon,
  FacebookIcon, TwitterIcon, InstagramIcon, TikTokIcon, WhatsAppIcon, TelegramIcon,
  WalletIcon, CompanyIcon, TermsIcon, ShieldIcon,
  SettingsIcon, TicketIcon, BookIcon, MegaphoneIcon, AgentIcon, TrophyIcon, BellIcon,
} from "../components/Icons";

export default function Profile() {
  const { user, profile } = useAuth();
  const { navigate } = useRouter();
  const toast = useToast();
  const [avatarUrl, setAvatarUrl] = useState("");
  const [copiedMember, setCopiedMember] = useState(false);
  const [copiedRef, setCopiedRef] = useState(false);

  useEffect(() => { if (!user) { navigate("/auth"); return; } if (profile) setAvatarUrl(profile.avatar_url || ""); }, [profile, user]);

  async function upAvatar(f: File | null) { if (!f) return; const r = await uploadFile(f, "avatars"); if (r.url) { setAvatarUrl(r.url!); toast("Avatar updated", "success"); } }
  const memberId = profile?.id?.slice(0, 16) || "";
  const referralLink = `${window.location.origin}/auth?ref=${encodeURIComponent(profile?.username || "")}`;

  if (!profile) return null;

  return (
    <div className="mx-auto max-w-lg animate-fade space-y-5 pb-10">
      {/* Avatar + name */}
      <div className="flex flex-col items-center pt-4">
        <div className="relative">
          {avatarUrl ? <img src={avatarUrl} className="h-20 w-20 rounded-full object-cover" style={{ boxShadow: "0 0 0 2px #14b8a6" }} /> : (
            <div className="flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br from-teal-500 to-emerald-500 text-3xl font-black text-white">B</div>
          )}
          <label className="absolute bottom-0 right-0 flex h-7 w-7 cursor-pointer items-center justify-center rounded-full bg-teal-500 text-white shadow-lg">
            <CameraIcon className="h-3.5 w-3.5" />
            <input type="file" accept="image/*" className="hidden" onChange={(e) => upAvatar(e.target.files?.[0] || null)} />
          </label>
        </div>
        <h2 className="mt-3 break-words text-center text-xl font-bold text-[#e6edf3]">{profile.full_name || profile.username}</h2>
        <p className="break-words text-center text-sm text-[#8b949e]">{profile.email}</p>
        <span className="mt-2 inline-flex items-center gap-1.5 rounded-full bg-teal-500/20 px-3 py-1 text-xs font-bold text-teal-400">
          <ShieldIcon className="h-3.5 w-3.5" /> Verified Member
        </span>
      </div>

      {/* Member ID + Referral */}
      <div className="space-y-3">
        <div className="rounded-2xl p-4" style={{ background: "#161b22", border: "1px solid #21262d" }}>
          <p className="mb-1 text-[10px] font-bold uppercase tracking-wide text-[#8b949e]">Member ID</p>
          <div className="flex items-center gap-2">
            <code className="min-w-0 flex-1 truncate text-sm font-mono text-[#e6edf3]">{memberId}...</code>
            <button onClick={() => { navigator.clipboard.writeText(memberId); setCopiedMember(true); setTimeout(() => setCopiedMember(false), 2000); }} className="rounded-lg bg-teal-500/20 p-2 text-xs text-teal-400">
              {copiedMember ? <CheckIcon className="h-4 w-4" /> : <CopyIcon className="h-4 w-4" />}
            </button>
          </div>
        </div>
        <div className="rounded-2xl p-4" style={{ background: "#161b22", border: "1px solid #21262d" }}>
          <p className="mb-1 text-[10px] font-bold uppercase tracking-wide text-[#8b949e]">Referral ID</p>
          <div className="flex items-center gap-2">
            <code className="min-w-0 flex-1 truncate text-sm font-mono text-[#e6edf3]">{referralLink}</code>
            <button onClick={() => { navigator.clipboard.writeText(referralLink); setCopiedRef(true); setTimeout(() => setCopiedRef(false), 2000); }} className="rounded-lg bg-teal-500/20 p-2 text-xs text-teal-400">
              {copiedRef ? <CheckIcon className="h-4 w-4" /> : <CopyIcon className="h-4 w-4" />}
            </button>
          </div>
          <p className="mt-1 text-xs text-[#8b949e]">Total referrals: 0</p>
        </div>
      </div>

      {/* Balance */}
      <div className="rounded-2xl bg-gradient-to-r from-amber-900/30 to-yellow-900/30 p-5" style={{ border: "1px solid rgba(245,158,11,.2)" }}>
        <div className="flex items-center gap-3">
          <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-amber-500/20 text-amber-400">
            <DollarIcon className="h-6 w-6" />
          </span>
          <div>
            <p className="text-[10px] font-bold uppercase text-[#8b949e]">Wallet Balance</p>
            <p className="text-3xl font-black text-amber-400">${(profile.balance || 0).toFixed(2)}</p>
          </div>
        </div>
      </div>

      {/* Deposit / Income row */}
      <div className="grid grid-cols-2 gap-3">
        <div className="rounded-2xl p-4" style={{ background: "#161b22", border: "1px solid #21262d" }}>
          <div className="mb-1 flex items-center gap-2"><CardIcon className="h-4 w-4 text-teal-400" /><p className="text-[10px] font-bold uppercase text-[#8b949e]">Deposit</p></div>
          <p className="text-lg font-black text-[#e6edf3]">$0.00</p>
        </div>
        <div className="rounded-2xl p-4" style={{ background: "#161b22", border: "1px solid #21262d" }}>
          <div className="mb-1 flex items-center gap-2"><DollarIcon className="h-4 w-4 text-emerald-400" /><p className="text-[10px] font-bold uppercase text-[#8b949e]">Income</p></div>
          <p className="text-lg font-black text-[#e6edf3]">$0.00</p>
        </div>
      </div>

      {/* Social icons strip */}
      <div className="flex justify-center gap-3 overflow-x-auto py-2">
        {[
          ["https://wa.me/", WhatsAppIcon],
          ["https://tiktok.com/", TikTokIcon],
          ["https://facebook.com/", FacebookIcon],
          ["https://t.me/", TelegramIcon],
          ["https://instagram.com/", InstagramIcon],
          ["https://x.com/", TwitterIcon],
        ].map(([url, Icon]) => (
          <a key={url as string} href={url as string} target="_blank" rel="noreferrer" className="flex flex-shrink-0 items-center justify-center rounded-xl bg-purple-500/20 text-purple-400 transition hover:bg-purple-500/30 shadow-md" style={{ width: 52, height: 52 }}>
            <Icon className="h-7 w-7" />
          </a>
        ))}
      </div>

      {/* Menu items */}
      <div className="overflow-hidden rounded-2xl" style={{ background: "#161b22", border: "1px solid #21262d" }}>
        <SectionLabel>Financial History</SectionLabel>
        <MenuItem Icon={CardIcon} label="Deposit History" onClick={() => navigate("/deposit")} />
        <MenuItem Icon={DollarIcon} label="Transaction History" onClick={() => navigate("/transactions")} />
        <MenuItem Icon={WalletIcon} label="Withdraw History" onClick={() => navigate("/withdraw")} />
        <SectionLabel>Community</SectionLabel>
        <MenuItem Icon={AgentIcon} label="Agent Status" onClick={() => navigate("/agent")} />
        <MenuItem Icon={TrophyIcon} label="Leaderboard" onClick={() => navigate("/leaderboard")} />
        <SectionLabel>Help & Info</SectionLabel>
        <MenuItem Icon={TicketIcon} label="Support Tickets" onClick={() => navigate("/support")} />
        <MenuItem Icon={BookIcon} label="How To Work" onClick={() => navigate("/how-it-works")} />
        <MenuItem Icon={MegaphoneIcon} label="Announcements" onClick={() => navigate("/announcements")} />
        <MenuItem Icon={CompanyIcon} label="About Company" onClick={() => navigate("/page/about")} />
        <MenuItem Icon={TermsIcon} label="Terms & Conditions" onClick={() => navigate("/page/terms")} />
        <MenuItem Icon={ShieldIcon} label="Privacy Policy" onClick={() => navigate("/page/privacy")} />
        <MenuItem Icon={BellIcon} label="Notifications" onClick={() => navigate("/notifications")} />
      </div>

      <button onClick={() => navigate("/account")} className="flex w-full items-center justify-center gap-2 rounded-2xl py-3.5 font-bold text-[#e6edf3] transition" style={{ background: "#161b22", border: "1px solid #21262d" }}>
        <SettingsIcon className="h-5 w-5" /> Settings
      </button>
    </div>
  );
}

function SectionLabel({ children }: { children: React.ReactNode }) {
  return <p className="px-4 pt-3 pb-1 text-[10px] font-bold uppercase tracking-wider text-[#8b949e]">{children}</p>;
}

function MenuItem({ Icon, label, onClick }: { Icon: (p: { className?: string }) => React.ReactNode; label: string; onClick: () => void }) {
  return (
    <button onClick={onClick} className="flex w-full items-center gap-3 px-4 py-3 text-sm font-semibold text-[#e6edf3] transition hover:bg-[#1c2333] border-b border-[#21262d] last:border-b-0">
      <Icon className="h-5 w-5 text-teal-400" />
      <span className="flex-1 text-left break-words">{label}</span>
      <ChevronRightIcon className="h-4 w-4 text-[#8b949e]" />
    </button>
  );
}
