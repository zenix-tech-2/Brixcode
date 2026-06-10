import { useState } from "react";
import { useRouter, Link } from "../lib/router";
import { useAuth } from "../lib/auth";
import { useToast } from "../lib/toast";
import { Button, Input } from "../components/ui";

export default function Auth() {
  const { signIn, signUp } = useAuth();
  const { navigate } = useRouter();
  const toast = useToast();
  const refId = new URLSearchParams(window.location.search).get("ref") || localStorage.getItem("bx_ref") || "";
  const [mode, setMode] = useState<"in" | "up">(refId ? "up" : "in");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [fullName, setFullName] = useState("");
  const [username, setUsername] = useState("");
  const [loading, setLoading] = useState(false);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    if (mode === "in") {
      const { error } = await signIn(email, password);
      if (error) toast(error, "error");
      else {
        toast("Welcome back! 👋", "success");
        navigate("/");
      }
    } else {
      if (!username.trim()) {
        toast("Pick a username", "error");
        setLoading(false);
        return;
      }
      const { error } = await signUp(email, password, fullName, username);
      if (error) toast(error, "error");
      else {
        toast("Account created! You can sign in now.", "success");
        setMode("in");
      }
    }
    setLoading(false);
  }

  return (
    <div className="flex min-h-[70vh] items-center justify-center animate-fade">
      <div className="w-full max-w-md">
        <div className="mb-6 text-center">
           <span className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-teal-500 to-emerald-500 text-xl font-black text-white shadow-lg shadow-teal-500/20">
            B
          </span>
          <h1 className="text-2xl font-extrabold text-[#e6edf3]">
            {mode === "in" ? "Welcome back" : "Join Brixnode"}
          </h1>
          <p className="mt-1 text-sm text-[#8b949e]">
            {mode === "in"
              ? "Sign in to access your library"
              : "Create your account to buy & sell"}
          </p>
        </div>

        {refId && mode === "up" && (
          <div className="mb-4 rounded-xl bg-emerald-500/10 px-4 py-3 text-center text-sm font-semibold text-emerald-400" style={{ border: "1px solid rgba(16,185,129,.2)" }}>
            You were invited by <b>@{refId}</b>
          </div>
        )}
        <form
          onSubmit={submit}
          className="space-y-4 rounded-2xl p-6" style={{ background: "#161b22", border: "1px solid #21262d" }}
        >
          {mode === "up" && (
            <>
              <div>
                <label className="mb-1 block text-sm font-semibold text-[#8b949e]">
                  Full name
                </label>
                <Input
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Jane Doe"
                />
              </div>
              <div>
                <label className="mb-1 block text-sm font-semibold text-[#8b949e]">
                  Username (your storefront & referral ID)
                </label>
                <Input
                  value={username}
                  onChange={(e) =>
                    setUsername(e.target.value.toLowerCase().replace(/[^a-z0-9_]/g, ""))
                  }
                  placeholder="janedoe"
                />
              </div>
            </>
          )}
          <div>
            <label className="mb-1 block text-sm font-semibold text-[#8b949e]">
              Email
            </label>
            <Input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@email.com"
              required
            />
          </div>
          <div>
            <label className="mb-1 block text-sm font-semibold text-[#8b949e]">
              Password
            </label>
            <Input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              required
            />
          </div>
          <Button className="w-full" size="lg" disabled={loading}>
            {loading
              ? "Please wait..."
              : mode === "in"
              ? "Sign in"
              : "Create account"}
          </Button>
        </form>

        <p className="mt-5 text-center text-sm text-[#8b949e]">
          {mode === "in" ? "New to Brixnode?" : "Already have an account?"}{" "}
          <button
            onClick={() => setMode(mode === "in" ? "up" : "in")}
            className="font-semibold text-teal-400 hover:underline"
          >
            {mode === "in" ? "Create account" : "Sign in"}
          </button>
        </p>
        <p className="mt-2 text-center text-xs text-[#484f58]">
          By continuing you agree to our{" "}
          <Link to="/page/terms" className="underline">
            Terms
          </Link>{" "}
          &{" "}
          <Link to="/page/privacy" className="underline">
            Privacy Policy
          </Link>
          .
        </p>
      </div>
    </div>
  );
}
