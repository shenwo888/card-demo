import { MapPin, ShieldCheck, MessageCircle } from "lucide-react";
import { WA_MESSAGES, waLink } from "@/config";

export function Contact() {
  return (
    <section id="contact" className="scroll-mt-4">
      <div className="mx-auto max-w-3xl px-4 py-10 sm:py-16">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-10 text-center shadow-sm">
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
            联系我们
          </h2>
          <p className="mt-3 text-slate-600 leading-relaxed">
            报价透明，确认需求与细节后再开始制作
          </p>

          <div className="mt-6 flex flex-col items-center justify-center gap-3 text-sm text-slate-600 sm:flex-row">
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-4 w-4 text-emerald-600" />
              服务范围：巴生 Klang / 雪隆 Selangor 线上服务
            </span>
            <span className="hidden sm:inline text-slate-300">|</span>
            <span className="inline-flex items-center gap-1.5">
              <ShieldCheck className="h-4 w-4 text-emerald-600" />
              先沟通后付款
            </span>
          </div>

          <a
            href={waLink(WA_MESSAGES.general)}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-xl bg-emerald-600 px-8 py-3.5 text-base font-semibold text-white shadow-lg shadow-emerald-600/20 transition-all duration-200 hover:bg-emerald-700 hover:-translate-y-0.5 active:translate-y-0"
          >
            <MessageCircle className="h-5 w-5" />
            WhatsApp 一键咨询
          </a>
        </div>
      </div>
    </section>
  );
}
