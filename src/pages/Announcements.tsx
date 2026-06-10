import { useEffect, useState } from "react";
import { useRouter } from "../lib/router";
import { supabase } from "../lib/supabase";
import type { Announcement } from "../lib/types";
import { Spinner } from "../components/ui";
import { ChevronLeftIcon, MegaphoneIcon, ChevronRightIcon, CalendarIcon } from "../components/Icons";

export default function Announcements() {
  const { navigate } = useRouter();
  const [list, setList] = useState<Announcement[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    supabase.from("announcements").select("*").order("created_at", { ascending: false }).then(({ data }) => {
      setList((data as Announcement[]) || []);
      setLoading(false);
    });
  }, []);

  return (
    <div className="mx-auto max-w-lg animate-fade space-y-5 pb-10">
      <div className="flex items-center gap-3">
        <button onClick={() => navigate("/profile")} className="rounded-lg p-1.5 text-[#8b949e] hover:bg-[#161b22]">
          <ChevronLeftIcon className="h-5 w-5" />
        </button>
        <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-teal-500/20 text-teal-400">
          <MegaphoneIcon className="h-5 w-5" />
        </span>
        <h1 className="text-xl font-bold text-[#e6edf3]">Announcements</h1>
      </div>

      {loading ? <div className="flex justify-center py-10"><Spinner /></div> : list.length === 0 ? (
        <div className="rounded-2xl p-10 text-center" style={{ background: "#161b22", border: "1px solid #21262d" }}>
          <MegaphoneIcon className="mx-auto h-10 w-10 text-[#8b949e]" />
          <p className="mt-3 text-[#8b949e]">No announcements yet.</p>
        </div>
      ) : (
        <div className="space-y-5">
          {list.map((a, i) => (
            <div key={a.id || i} className="overflow-hidden rounded-2xl" style={{ background: "#161b22", border: "1px solid #21262d" }}>
              <div className="relative h-48 bg-gradient-to-br from-teal-900/60 to-slate-900 flex items-center justify-center">
                {a.image_url ? <img src={a.image_url} alt="" className="h-full w-full object-cover" /> : (
                  <div className="px-6 text-center">
                    <p className="break-words text-3xl font-black text-teal-400">{a.title}</p>
                    <p className="mt-1 break-words text-sm text-teal-300/70">{a.subtitle}</p>
                  </div>
                )}
                <span className="absolute left-3 top-3 rounded-full bg-black/60 px-3 py-1 text-[10px] font-bold text-white backdrop-blur">NEWS</span>
              </div>
              <div className="p-4">
                <p className="text-[10px] font-bold uppercase text-teal-400">{a.tag || "OFFICIAL UPDATE"}{i === 0 && " · #01"}</p>
                <h3 className="mt-1 break-words text-lg font-bold text-[#e6edf3]">{a.title}</h3>
                <p className="mt-1 line-clamp-2 break-words text-sm text-[#8b949e]">{a.body}</p>
                <div className="mt-3 flex items-center justify-between">
                  <span className="flex items-center gap-1.5 text-xs text-[#8b949e]">
                    <CalendarIcon className="h-3.5 w-3.5" /> {a.date || "Recent"}
                  </span>
                  <button className="flex items-center gap-1 text-xs font-bold text-teal-400">
                    Read more <ChevronRightIcon className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
