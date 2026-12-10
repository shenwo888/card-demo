import { Hero } from "@/components/Hero";
import { Services } from "@/components/Services";
import { HowItWorks } from "@/components/HowItWorks";
import { Contact } from "@/components/Contact";

export default function App() {
  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#0F172A] font-sans antialiased">
      <Hero />
      <Services />
      <HowItWorks />
      <Contact />
      <footer className="border-t border-slate-200 py-6 text-center text-xs text-slate-400">
        小元 · 本地商家线上名片与宣传服务
      </footer>
    </div>
  );
}
