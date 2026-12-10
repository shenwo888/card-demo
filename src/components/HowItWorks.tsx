import { STEPS } from "@/config";
import { Icon } from "@/components/Icon";

export function HowItWorks() {
  return (
    <section id="how-it-works" className="scroll-mt-4 bg-white border-y border-slate-200">
      <div className="mx-auto max-w-5xl px-4 py-10 sm:py-16">
        <div className="text-center">
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
            怎么合作？
          </h2>
          <p className="mt-2 text-slate-600">三步搞定，全程手机沟通</p>
        </div>

        <ol className="mt-10 grid gap-8 sm:grid-cols-3 sm:gap-6">
          {STEPS.map((step, index) => (
            <li key={step.title} className="relative flex flex-col items-center text-center">
              {index < STEPS.length - 1 && (
                <div
                  aria-hidden
                  className="absolute top-7 left-[calc(50%+2.75rem)] hidden h-0.5 w-[calc(100%-5.5rem)] bg-gradient-to-r from-emerald-300 to-slate-200 sm:block"
                />
              )}
              <div className="relative flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-600 text-white shadow-md shadow-emerald-600/20">
                <Icon name={step.icon} className="h-6 w-6" />
                <span className="absolute -top-1.5 -right-1.5 flex h-5 w-5 items-center justify-center rounded-full bg-slate-900 text-[11px] font-bold text-white">
                  {index + 1}
                </span>
              </div>
              <p className="mt-4 text-xs font-medium uppercase tracking-wider text-emerald-600">
                {step.step}
              </p>
              <h3 className="mt-1 text-lg font-semibold text-slate-900">{step.title}</h3>
              <p className="mt-2 max-w-[16rem] text-sm leading-relaxed text-slate-600">
                {step.description}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
