import { useState } from "react";
import { Rocket, Clock, ArrowRight, Mail, Sparkles } from "lucide-react";

const ComingSoon = () => {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!email.trim()) return;

    setSubmitted(true);
    setEmail("");
  };

  return (
    <main className="min-h-screen flex items-center justify-center bg-gradient-to-br from-[#090909] via-[#17130b] to-[#241b0b] px-5 py-12 text-white">
      <div className="w-full max-w-3xl text-center">
        {/* Logo */}
        <div className="flex justify-center mb-12">
          <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-amber-400/10 border border-amber-400/30 shadow-lg shadow-amber-500/10">
            <Rocket className="h-8 w-8 text-amber-400" />
          </div>
        </div>

        {/* Badge */}
        <div className="inline-flex items-center gap-2 rounded-full border border-amber-400/30 bg-amber-400/10 px-4 py-2 text-sm text-amber-300 mb-7">
          <Sparkles size={16} />
          Something exciting is coming
        </div>

        {/* Heading */}
        <h1 className="text-4xl sm:text-6xl md:text-7xl font-bold tracking-tight leading-tight">
          We're Launching
          <span className="block text-transparent bg-clip-text bg-gradient-to-r from-yellow-200 via-amber-400 to-yellow-600 mt-2">
            Soon!
          </span>
        </h1>

        {/* Description */}
        <p className="mx-auto mt-7 max-w-xl text-base sm:text-lg leading-8 text-stone-400">
          We're working hard behind the scenes to bring you something amazing.
          Our new experience is almost ready. Stay tuned!
        </p>

        {/* Status */}
        <div className="mx-auto mt-10 inline-flex items-center gap-3 rounded-xl border border-amber-400/15 bg-white/[0.03] px-6 py-4">
          <Clock className="text-amber-400" size={22} />
          <div className="text-left">
            <p className="text-sm font-semibold text-amber-100">
              Under Development
            </p>
            <p className="text-xs text-stone-500 mt-1">
              Building something better for you
            </p>
          </div>
        </div>

        {/* Email Subscription */}
        <div className="mx-auto mt-12 max-w-md">
          <h2 className="text-lg font-semibold mb-3 text-amber-100">
            Be the first to know!
          </h2>

          {submitted ? (
            <p className="rounded-xl border border-green-500/30 bg-green-500/10 p-4 text-green-300">
              Thank you! We'll keep you updated.
            </p>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="flex flex-col sm:flex-row gap-3"
            >
              <div className="flex flex-1 items-center gap-3 rounded-xl border border-amber-400/20 bg-white/[0.04] px-4 focus-within:border-amber-400/60 transition">
                <Mail size={19} className="text-amber-400" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email address"
                  className="w-full bg-transparent py-4 text-sm outline-none placeholder:text-stone-500 text-white"
                />
              </div>

              <button
                type="submit"
                className="flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-amber-400 to-yellow-600 px-6 py-4 text-sm font-bold text-black shadow-lg shadow-amber-500/10 transition hover:from-yellow-300 hover:to-amber-500"
              >
                Notify Me
                <ArrowRight size={17} />
              </button>
            </form>
          )}
        </div>

        {/* Footer */}
        <div className="mt-20 border-t border-amber-400/10 pt-7">
          <p className="text-sm text-stone-500">
            © {new Date().getFullYear()} All Rights Reserved.
          </p>
          <p className="mt-2 text-xs text-stone-600">
            Made with care. Coming soon !
          </p>
        </div>
      </div>
    </main>
  );
};

export default ComingSoon;
