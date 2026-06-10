import { useEffect, useState } from "react";
import { useRouter } from "../lib/router";
import { useAuth } from "../lib/auth";
import { useToast } from "../lib/toast";
import { supabase } from "../lib/supabase";
import type { AgentRequest } from "../lib/types";
import { Input, Textarea, Spinner, Badge, Card } from "../components/ui";
import { ChevronLeftIcon, CheckIcon, ShieldIcon, AgentIcon, DollarIcon } from "../components/Icons";

export default function Agent() {
  const { user, profile } = useAuth();
  const { navigate } = useRouter();
  const toast = useToast();
  const [form, setForm] = useState({ agent_id: "", phone: "", email: "", portfolio: "", message: "" });
  const [requests, setRequests] = useState<AgentRequest[]>([]);
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);

  useEffect(() => { if (!user) { navigate("/auth"); return; } load(); }, [user]);
  async function load() {
    if (!user) return;
    const { data } = await supabase.from("agent_requests").select("*").eq("user_id", user.id).order("created_at", { ascending: false });
    setRequests((data as AgentRequest[]) || []);
    setLoading(false);
  }

  async function apply() {
    if (!form.agent_id.trim()) { toast("Agent ID is required", "error"); return; }
    if (!form.phone.trim() && !form.email.trim()) { toast("Provide at least a phone or email", "error"); return; }
    setBusy(true);
    const { error } = await supabase.from("agent_requests").insert({
      user_id: user!.id,
      agent_id: `${form.agent_id}||${form.phone}||${form.email}||${form.portfolio}||${form.message}`,
      status: "pending",
    });
    if (error) { toast(error.message, "error"); setBusy(false); return; }
    toast("Application submitted successfully", "success");
    setForm({ agent_id: "", phone: "", email: "", portfolio: "", message: "" });
    setBusy(false);
    load();
  }

  if (loading) return <div className="flex justify-center py-20"><Spinner /></div>;

  const hasPending = requests.some((r) => r.status === "pending");
  const isApproved = profile?.agent_approved;

  return (
    <div className="mx-auto max-w-lg animate-fade space-y-5 pb-10">
      {/* Header */}
      <div className="flex items-center gap-3">
        <button onClick={() => navigate("/profile")} className="rounded-lg p-1.5 text-[#8b949e] hover:bg-[#161b22]">
          <ChevronLeftIcon className="h-5 w-5" />
        </button>
        <h1 className="text-xl font-bold text-[#e6edf3]">Agent Program</h1>
      </div>

      {/* Status card */}
      <Card className="p-6 text-center">
        <span className={`mx-auto flex h-16 w-16 items-center justify-center rounded-2xl ${isApproved ? "bg-teal-500/15 text-teal-400" : "bg-amber-500/15 text-amber-400"}`}>
          {isApproved ? <CheckIcon className="h-8 w-8" /> : <ShieldIcon className="h-8 w-8" />}
        </span>
        <h2 className="mt-3 break-words text-xl font-bold text-[#e6edf3]">
          {isApproved ? "Approved Agent" : "Become an Agent"}
        </h2>
        <p className="mt-1 break-words text-sm text-[#8b949e]">
          {isApproved
            ? `Level ${profile?.agent_level || 0} — Earn commission on every referral sale.`
            : "Fill out the form below to apply. We review within 24h."}
        </p>
        {isApproved && (
          <div className="mt-4 grid grid-cols-2 gap-3">
            <div className="rounded-xl p-3" style={{ background: "#0d1117", border: "1px solid #21262d" }}>
              <AgentIcon className="mx-auto h-5 w-5 text-teal-400" />
              <p className="mt-1 text-[10px] font-bold uppercase text-[#8b949e]">Level</p>
              <p className="text-lg font-black text-[#e6edf3]">{profile?.agent_level || 0}</p>
            </div>
            <div className="rounded-xl p-3" style={{ background: "#0d1117", border: "1px solid #21262d" }}>
              <DollarIcon className="mx-auto h-5 w-5 text-emerald-400" />
              <p className="mt-1 text-[10px] font-bold uppercase text-[#8b949e]">Earnings</p>
              <p className="text-lg font-black text-emerald-400">${(profile?.agent_earnings || 0).toFixed(2)}</p>
            </div>
          </div>
        )}
      </Card>

      {/* Application form */}
      {!isApproved && !hasPending && (
        <Card className="space-y-3 p-5">
          <h3 className="text-sm font-bold text-[#e6edf3]">Application Form</h3>
          <div>
            <label className="mb-1 block text-[10px] font-bold uppercase text-[#8b949e]">Agent ID / Username</label>
            <Input value={form.agent_id} onChange={(e) => setForm({ ...form, agent_id: e.target.value })} placeholder="Your preferred agent ID" />
          </div>
          <div>
            <label className="mb-1 block text-[10px] font-bold uppercase text-[#8b949e]">Phone / WhatsApp</label>
            <Input value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} placeholder="+1 555 000 0000" />
          </div>
          <div>
            <label className="mb-1 block text-[10px] font-bold uppercase text-[#8b949e]">Contact Email</label>
            <Input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="you@email.com" />
          </div>
          <div>
            <label className="mb-1 block text-[10px] font-bold uppercase text-[#8b949e]">Portfolio / Social Links</label>
            <Textarea rows={2} value={form.portfolio} onChange={(e) => setForm({ ...form, portfolio: e.target.value })} placeholder="Links to your social profiles, website, past work..." />
          </div>
          <div>
            <label className="mb-1 block text-[10px] font-bold uppercase text-[#8b949e]">Why should we approve you?</label>
            <Textarea rows={3} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} placeholder="Tell us about your experience, reach, and how you plan to promote..." />
          </div>
          <button onClick={apply} disabled={busy}
            className="w-full rounded-2xl bg-gradient-to-r from-teal-500 to-emerald-500 py-3 text-sm font-bold text-white disabled:opacity-50">
            {busy ? "Submitting..." : "Submit Application"}
          </button>
        </Card>
      )}

      {hasPending && (
        <Card className="p-5 text-center">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-amber-500/15 text-amber-400">
            <ShieldIcon className="h-6 w-6" />
          </div>
          <p className="mt-3 text-sm font-semibold text-amber-400">Application under review</p>
          <p className="mt-1 text-xs text-[#8b949e]">We will notify you once it is processed.</p>
        </Card>
      )}

      {/* History */}
      {requests.length > 0 && (
        <div className="space-y-2">
          <h3 className="text-sm font-bold text-[#e6edf3]">Application History</h3>
          {requests.map((r) => {
            const parts = (r.agent_id || "").split("||");
            return (
              <Card key={r.id} className="flex items-center justify-between p-3">
                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold text-[#e6edf3]">ID: {parts[0]}</p>
                  {parts[1] && <p className="truncate text-xs text-[#8b949e]">{parts[1]}</p>}
                </div>
                <Badge color={r.status === "approved" ? "green" : r.status === "rejected" ? "rose" : "amber"}>{r.status}</Badge>
              </Card>
            );
          })}
        </div>
      )}
    </div>
  );
}
