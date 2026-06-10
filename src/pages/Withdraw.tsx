import { useEffect, useState } from "react";
import { useRouter } from "../lib/router";
import { useAuth } from "../lib/auth";
import { useToast } from "../lib/toast";
import { supabase } from "../lib/supabase";
import { money, fetchPaymentMethods } from "../lib/data";
import type { PaymentMethod } from "../lib/types";
import { Input, Spinner } from "../components/ui";
import { ChevronLeftIcon, WalletIcon, DollarIcon } from "../components/Icons";

export default function Withdraw() {
  const { user, profile } = useAuth();
  const { navigate } = useRouter();
  const toast = useToast();
  const [methods, setMethods] = useState<PaymentMethod[]>([]);
  const [method, setMethod] = useState("");
  const [amount, setAmount] = useState("");
  const [address, setAddress] = useState("");
  const [busy, setBusy] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) { navigate("/auth"); return; }
    fetchPaymentMethods().then((m) => {
      setMethods(m);
      if (m.length > 0) setMethod(m[0].label);
      setLoading(false);
    });
  }, [user]);

  async function submit() {
    if (!Number(amount) || Number(amount) < 5) { toast("Min $5", "error"); return; }
    if (!method) { toast("Select a method", "error"); return; }
    setBusy(true);
    const { error } = await supabase.from("payout_requests").insert({
      user_id: user!.id, amount: Number(amount), method, details: `${method}: ${address}`, status: "pending",
    });
    if (error) { toast(error.message, "error"); setBusy(false); return; }
    toast("Withdraw request submitted", "success");
    setAmount(""); setAddress(""); setBusy(false);
  }

  if (loading) return <div className="flex justify-center py-20"><Spinner /></div>;

  return (
    <div className="mx-auto max-w-lg animate-fade space-y-5 pb-10">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <button onClick={() => navigate("/profile")} className="rounded-lg p-1.5 text-[#8b949e] hover:bg-[#161b22]">
            <ChevronLeftIcon className="h-5 w-5" />
          </button>
          <h1 className="text-xl font-bold text-[#e6edf3]">Withdraw</h1>
        </div>
        <button onClick={() => navigate("/payouts")} className="flex items-center gap-1.5 rounded-lg bg-teal-500/10 px-3 py-1.5 text-xs font-bold text-teal-400">
          <WalletIcon className="h-4 w-4" /> History
        </button>
      </div>

      {/* Balance card */}
      <div className="rounded-2xl p-4" style={{ background: "#161b22", border: "1px solid rgba(20,184,166,.2)" }}>
        <div className="mb-3 flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
          <span className="text-[10px] font-bold uppercase text-emerald-400">Live</span>
        </div>
        <div className="grid grid-cols-2 gap-3">
          <BalanceBox label="Sales Earnings" val={money(profile?.balance || 0)} teal />
          <BalanceBox label="Agent Gains" val={money(profile?.agent_earnings || 0)} />
          <BalanceBox label="Already Withdrawn" val="$0.00" />
          <BalanceBox label="Withdrawable Now" val={money(profile?.balance || 0)} teal />
        </div>
      </div>

      {/* Form */}
      <div className="space-y-3">
        <div>
          <p className="mb-2 text-xs font-bold uppercase text-[#8b949e]">Payment Method</p>
          {methods.length === 0 ? (
            <p className="rounded-xl p-3 text-xs text-amber-400" style={{ background: "#161b22", border: "1px solid #21262d" }}>No payment methods configured. Admin needs to add them.</p>
          ) : (
            <div className="flex gap-2 flex-wrap">
              {methods.map((m) => (
                <button key={m.id} onClick={() => setMethod(m.label)}
                  className={`flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-bold transition ${method === m.label ? "bg-teal-500/15 text-teal-400" : "text-[#8b949e]"}`}
                  style={{ border: method === m.label ? "1px solid rgba(20,184,166,.4)" : "1px solid #21262d" }}>
                  <DollarIcon className="h-3.5 w-3.5" /> {m.label}
                </button>
              ))}
            </div>
          )}
        </div>
        <Input type="number" placeholder="Amount — Min $5" value={amount} onChange={(e) => setAmount(e.target.value)} />
        <Input placeholder={`${method || "Payment"} Address / ID`} value={address} onChange={(e) => setAddress(e.target.value)} />
        <button onClick={submit} disabled={busy || !method}
          className="w-full rounded-2xl bg-gradient-to-r from-teal-500 to-emerald-500 py-3.5 text-sm font-bold text-white disabled:opacity-50">
          {busy ? "Submitting..." : "Submit Withdraw Request"}
        </button>
      </div>
    </div>
  );
}

function BalanceBox({ label, val, teal }: { label: string; val: string; teal?: boolean }) {
  return (
    <div className="rounded-xl p-3" style={{ background: "#0d1117", border: teal ? "1px solid rgba(20,184,166,.2)" : "1px solid #21262d" }}>
      <p className="text-[10px] font-bold uppercase text-[#8b949e]">{label}</p>
      <p className={`text-base font-black ${teal ? "text-teal-400" : "text-[#e6edf3]"}`}>{val}</p>
    </div>
  );
}
