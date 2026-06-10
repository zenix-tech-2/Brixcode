import { useEffect, useState } from "react";
import { useRouter } from "../lib/router";
import { useAuth } from "../lib/auth";
import { useToast } from "../lib/toast";
import { supabase } from "../lib/supabase";
import { money, fmtDate, uploadFile } from "../lib/data";
import type { Transaction } from "../lib/types";
import { Input, Spinner, Badge } from "../components/ui";
import { ChevronLeftIcon, CardIcon, UploadIcon } from "../components/Icons";

export default function Deposit() {
  const { user } = useAuth();
  const { navigate } = useRouter();
  const toast = useToast();
  const [txs, setTxs] = useState<Transaction[]>([]);
  const [loading, setLoading] = useState(true);
  const [amount, setAmount] = useState("");
  const [method, setMethod] = useState("");
  const [proof, setProof] = useState<File | null>(null);
  const [busy, setBusy] = useState(false);

  useEffect(() => { if (!user) { navigate("/auth"); return; } load(); }, [user]);
  async function load() { const { data } = await supabase.from("transactions").select("*").eq("user_id", user!.id).eq("type", "deposit").order("created_at", { ascending: false }); setTxs((data as Transaction[]) || []); setLoading(false); }

  async function submit() {
    if (!Number(amount)) { toast("Enter amount", "error"); return; }
    setBusy(true);
    let proofUrl = "";
    if (proof) { const up = await uploadFile(proof, "deposits"); proofUrl = up.url || ""; }
    const { error } = await supabase.from("transactions").insert({ user_id: user!.id, type: "deposit", amount: Number(amount), status: "pending", method, proof_url: proofUrl });
    if (error) { toast(error.message, "error"); setBusy(false); return; }
    toast("Deposit submitted — pending approval", "success");
    setAmount(""); setMethod(""); setProof(null); setBusy(false);
    load();
  }

  if (loading) return <div className="flex justify-center py-20"><Spinner /></div>;

  return (
    <div className="mx-auto max-w-lg animate-fade space-y-5 pb-10">
      <div className="flex items-center gap-3">
        <button onClick={() => navigate("/profile")} className="rounded-lg p-1.5 text-[#8b949e] hover:bg-[#161b22]">
          <ChevronLeftIcon className="h-5 w-5" />
        </button>
        <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-teal-500/20 text-teal-400">
          <CardIcon className="h-5 w-5" />
        </span>
        <h1 className="text-xl font-bold text-[#e6edf3]">Deposit</h1>
      </div>

      <div className="space-y-3 rounded-2xl p-5" style={{ background: "#161b22", border: "1px solid #21262d" }}>
        <Input type="number" value={amount} onChange={(e) => setAmount(e.target.value)} placeholder="Amount (USD)" className="text-[#e6edf3]" style={{ background: "#0d1117", border: "1px solid #21262d" }} />
        <Input value={method} onChange={(e) => setMethod(e.target.value)} placeholder="Payment method" className="text-[#e6edf3]" style={{ background: "#0d1117", border: "1px solid #21262d" }} />
        <label className="flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-dashed border-[#21262d] p-4 text-sm text-[#8b949e] transition hover:border-teal-500/40">
          <UploadIcon className="h-4 w-4" />
          {proof ? proof.name : "Upload payment proof"}
          <input type="file" accept="image/*" className="hidden" onChange={(e) => setProof(e.target.files?.[0] || null)} />
        </label>
        <button onClick={submit} disabled={busy} className="w-full rounded-2xl bg-gradient-to-r from-teal-500 to-emerald-500 py-3 font-bold text-white disabled:opacity-50">{busy ? "Submitting..." : "Submit Deposit"}</button>
      </div>

      <div>
        <h3 className="mb-2 font-bold text-[#e6edf3]">Deposit History</h3>
        <div className="space-y-2">
          {txs.length === 0 && <p className="text-sm text-[#8b949e]">No deposits yet.</p>}
          {txs.map((t) => (
            <div key={t.id} className="flex items-center justify-between rounded-xl p-4" style={{ background: "#161b22", border: "1px solid #21262d" }}>
              <div>
                <p className="break-words font-bold text-[#e6edf3]">{money(t.amount)}</p>
                <p className="break-words text-xs text-[#8b949e]">{t.method} · {fmtDate(t.created_at)}</p>
              </div>
              <Badge color={t.status === "approved" ? "green" : t.status === "rejected" ? "rose" : "amber"}>{t.status}</Badge>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
