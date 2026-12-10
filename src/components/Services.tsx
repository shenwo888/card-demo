import { Check } from "lucide-react";
import { SERVICES, WA_MESSAGES, waLink } from "@/config";
import { Icon } from "@/components/Icon";

export function Services() {
  return (
    <section id="services" className="scroll-mt-4">
      <div className="mx-auto max-w-5xl px-4 py-8 sm:py-12">
        <div className="text-center">
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
            服务与价目表
          </h2>
          <p className="mt-2 text-slate-600">报价透明，选好服务直接 WhatsApp 咨询</p>
        </div>

        <div className="mt-8 grid gap-4 sm:gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((service) => (
            <article
              key={service.id}
              className={`relative flex flex-col rounded-2xl border bg-white p-6 transition-all duration-200 hover:-translate-y-1 hover:shadow-lg ${
                service.highlighted
                  ? "border-emerald-300 shadow-md shadow-emerald-600/10 ring-1 ring-emerald-300/50"
                  : "border-slate-200 shadow-sm hover:border-slate-300"
              }`}
            >
              {service.highlighted && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-emerald-600 px-3 py-1 text-xs font-semibold text-white">
                  最受欢迎
                </span>
              )}

              <div
                className={`flex h-12 w-12 items-center justify-center rounded-xl ${
                  service.highlighted
                    ? "bg-emerald-600 text-white"
                    : "bg-emerald-50 text-emerald-600"
                }`}
              >
                <Icon name={service.icon} className="h-6 w-6" />
              </div>

              <h3 className="mt-4 text-lg font-semibold leading-snug text-slate-900">
                {service.name}
              </h3>

              <p className="mt-2 text-slate-600 text-sm leading-relaxed">
                {service.description}
              </p>

              <ul className="mt-4 space-y-2">
                {service.features.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-center gap-2 text-sm text-slate-600"
                  >
                    <Check className="h-4 w-4 shrink-0 text-emerald-600" />
                    {feature}
                  </li>
                ))}
              </ul>

              <div className="mt-auto pt-6">
                <div className="flex items-baseline gap-1">
                  <span className="text-3xl font-bold tracking-tight text-slate-900">
                    {service.price}
                  </span>
                  <span className="text-sm text-slate-500">{service.unit}</span>
                </div>
                <a
                  href={waLink(service.cta)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`mt-4 inline-flex w-full items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold transition-all duration-200 ${
                    service.highlighted
                      ? "bg-emerald-600 text-white shadow-md shadow-emerald-600/20 hover:bg-emerald-700"
                      : "border border-emerald-600 bg-white text-emerald-700 hover:bg-emerald-600 hover:text-white"
                  }`}
                >
                  咨询此项
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
