import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";

export default function Home() {
  return (
    <div className="flex min-h-screen w-full items-center justify-center bg-black p-2 sm:p-3 lg:p-4">
      <section className="relative flex min-h-[calc(100vh-1rem)] w-full max-w-[1240px] flex-col overflow-hidden rounded-[28px] bg-[#090909] ring-1 ring-white/5 lg:min-h-[770px]">
        {/* Background: soft radial spotlight + vignette + floor fade */}
        <div aria-hidden className="pointer-events-none absolute inset-0 z-0">
          {/* spotlight behind the figure */}
          <div className="absolute inset-0 bg-[radial-gradient(42%_50%_at_50%_44%,rgba(255,255,255,0.10),transparent_60%)]" />
          {/* faint lime lift low-center */}
          <div className="absolute inset-0 bg-[radial-gradient(45%_40%_at_50%_78%,rgba(200,240,49,0.06),transparent_70%)]" />
          {/* vignette */}
          <div className="absolute inset-0 bg-[radial-gradient(120%_120%_at_50%_50%,transparent_52%,rgba(0,0,0,0.65)_100%)]" />
          {/* floor fade */}
          <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-[#090909] to-transparent" />
        </div>

        <Navbar />
        <Hero />
      </section>
    </div>
  );
}
