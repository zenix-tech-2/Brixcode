import { useEffect, useState } from "react";
import { useRouter } from "../lib/router";
import { supabase } from "../lib/supabase";
import type { Profile } from "../lib/types";
import { Spinner } from "../components/ui";
import { ChevronLeftIcon, TrophyIcon, AgentIcon } from "../components/Icons";

export default function Leaderboard() {
  const { navigate } = useRouter();
  const [users, setUsers] = useState<Profile[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    supabase.from("profiles").select("*").order("balance", { ascending: false }).limit(50).then(({ data }) => {
      setUsers((data as Profile[]) || []);
      setLoading(false);
    });
  }, []);

  if (loading) return <div className="flex justify-center py-20"><Spinner /></div>;

  return (
    <div className="mx-auto max-w-lg animate-fade space-y-4 pb-10">
      <div className="flex items-center gap-3">
        <button onClick={() => navigate("/profile")} className="rounded-lg p-1.5 text-[#8b949e] hover:bg-[#161b22]">
          <ChevronLeftIcon className="h-5 w-5" />
        </button>
        <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-amber-500/20 text-amber-400">
          <TrophyIcon className="h-5 w-5" />
        </span>
        <h1 className="text-xl font-bold text-[#e6edf3]">Leaderboard</h1>
      </div>

      <div className="space-y-2">
        {users.length === 0 && (
          <div className="rounded-2xl p-10 text-center" style={{ background: "#161b22", border: "1px solid #21262d" }}>
            <TrophyIcon className="mx-auto h-10 w-10 text-[#8b949e]" />
            <p className="mt-3 text-[#8b949e]">No users yet.</p>
          </div>
        )}
        {users.map((u, i) => (
          <div key={u.id} className="flex items-center gap-3 rounded-xl p-3" style={{ background: i < 3 ? "linear-gradient(135deg, rgba(245,158,11,.15), rgba(20,184,166,.1))" : "#161b22", border: i < 3 ? "1px solid rgba(245,158,11,.3)" : "1px solid #21262d" }}>
            <span className={`w-10 text-center text-sm font-black ${i === 0 ? "text-amber-400" : i === 1 ? "text-slate-300" : i === 2 ? "text-amber-600" : "text-[#8b949e]"}`}>{i < 3 ? ["1", "2", "3"][i] : `#${i + 1}`}</span>
            {u.avatar_url ? <img src={u.avatar_url} alt="" className="h-9 w-9 rounded-full object-cover" /> : (
              <div className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-teal-500 to-emerald-500 text-white">
                <AgentIcon className="h-5 w-5" />
              </div>
            )}
            <div className="min-w-0 flex-1">
              <p className="break-words truncate font-bold text-[#e6edf3]">@{u.username}</p>
              <p className="truncate text-xs text-[#8b949e]">{u.full_name}</p>
            </div>
            <p className="font-black text-teal-400">${(u.balance || 0).toFixed(2)}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
