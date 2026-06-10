import { useState } from "react";
import { useRouter } from "../lib/router";
import { ChevronLeftIcon, BookIcon, PlayIcon, VolumeIcon, FullscreenIcon, DotsIcon } from "../components/Icons";

const ITEMS = [
  { title: "Create an Account", desc: "Sign up with email or social login and verify your identity to start." },
  { title: "Browse & Discover", desc: "Explore the marketplace for digital tools, AI assets, courses and more." },
  { title: "Make a Payment", desc: "Choose a payment method, pay externally and upload your proof screenshot." },
  { title: "Get Instant Access", desc: "Once the admin approves your payment, the product is instantly unlocked in your library." },
];

export default function HowItWorks() {
  const { navigate } = useRouter();
  const [active, setActive] = useState(0);

  return (
    <div className="mx-auto max-w-lg animate-fade space-y-4 pb-10">
      <div className="flex items-center gap-3">
        <button onClick={() => navigate("/profile")} className="rounded-lg p-1.5 text-[#8b949e] hover:bg-[#161b22]">
          <ChevronLeftIcon className="h-5 w-5" />
        </button>
        <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-teal-500/20 text-teal-400">
          <BookIcon className="h-5 w-5" />
        </span>
        <h1 className="text-xl font-bold text-[#e6edf3]">How It Works</h1>
      </div>

      <div className="space-y-4">
        {ITEMS.map((item, i) => (
          <div key={i} className="overflow-hidden rounded-2xl" style={{ background: "#161b22", border: active === i ? "1px solid rgba(20,184,166,.4)" : "1px solid #21262d" }}>
            <div className="relative flex h-44 items-center justify-center bg-[#0d1117]">
              <button onClick={() => setActive(i)} className="flex h-14 w-14 items-center justify-center rounded-full bg-white/20 backdrop-blur transition hover:bg-white/30">
                <PlayIcon className="h-6 w-6 text-white" />
              </button>
              <span className="absolute bottom-2 left-3 text-xs text-white/60">0:00</span>
              <div className="absolute bottom-2 right-3 flex items-center gap-2 text-white/60">
                <VolumeIcon className="h-4 w-4" />
                <FullscreenIcon className="h-4 w-4" />
                <DotsIcon className="h-4 w-4" />
              </div>
              <div className="absolute bottom-0 left-0 right-0 h-1 bg-teal-500" style={{ width: active === i ? "45%" : "0" }} />
            </div>
            <div className="p-4">
              <span className="text-[10px] font-bold text-teal-400">{active === i ? "Now Playing Panel" : "Tap To Play"}</span>
              <h3 className="mt-1 break-words font-bold text-[#e6edf3]">{item.title}</h3>
              <p className="mt-1 break-words text-sm text-[#8b949e]">{item.desc}</p>
              <div className="mt-3 flex gap-2">
                <button onClick={() => setActive(i)} className="rounded-lg px-4 py-2 text-xs font-bold text-teal-400" style={{ border: "1px solid rgba(20,184,166,.4)" }}>
                  <PlayIcon className="mr-1.5 inline h-3 w-3" /> Playing Here
                </button>
                <button onClick={() => navigator.clipboard.writeText(window.location.href)} className="rounded-lg px-4 py-2 text-xs font-bold text-[#8b949e]" style={{ border: "1px solid #21262d" }}>
                  <DotsIcon className="mr-1.5 inline h-3 w-3" /> Copy Video Link
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
