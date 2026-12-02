"use client";

import { useState } from "react";
import {
  LayoutDashboard, Gamepad2, Trophy, Users,
  CalendarDays, Settings, Bird, Menu
} from "lucide-react";

const tabs = [
  ["overview", "الرئيسية", LayoutDashboard],
  ["games", "الألعاب", Gamepad2],
  ["events", "الفعاليات", CalendarDays],
  ["players", "اللاعبون", Users],
  ["ranking", "المتصدرون", Trophy],
  ["settings", "الإعدادات", Settings]
];

export default function Home() {
  const [active, setActive] = useState("overview");
  const [menu, setMenu] = useState(false);

  const current = tabs.find(t => t[0] === active);

  return (
    <main dir="rtl" className="min-h-screen bg-[#071827] text-white flex">
      <aside className={`${menu ? "block" : "hidden"} md:block w-64 bg-[#0D263A] p-6 border-l border-[#193B52]`}>
        <div className="flex items-center gap-3 mb-12">
          <div className="w-12 h-12 rounded-xl bg-cyan-400 text-[#071827] grid place-items-center">
            <Bird size={29} />
          </div>
          <div>
            <h1 className="text-2xl font-black tracking-widest">SOUL</h1>
            <p className="text-cyan-300 text-xs">BOT CONTROL PANEL</p>
          </div>
        </div>

        <p className="text-slate-500 text-xs mb-4">القائمة الرئيسية</p>
        <nav className="space-y-2">
          {tabs.map(([id, label, Icon]) => (
            <button
              key={id}
              onClick={() => { setActive(id); setMenu(false); }}
              className={`w-full flex items-center gap-3 p-3 rounded-xl transition ${
                active === id
                  ? "bg-cyan-400 text-[#071827] font-bold"
                  : "text-slate-300 hover:bg-[#193B52]"
              }`}
            >
              <Icon size={19} />
              {label}
            </button>
          ))}
        </nav>
      </aside>

      <section className="flex-1 min-w-0">
        <header className="h-20 border-b border-[#193B52] flex items-center justify-between px-5 md:px-9">
          <div className="flex items-center gap-3">
            <button className="md:hidden" onClick={() => setMenu(!menu)}>
              <Menu />
            </button>
            <div>
              <p className="text-slate-400 text-xs">مرحباً بك في</p>
              <h2 className="font-bold text-lg">لوحة تحكم SoulBot</h2>
            </div>
          </div>
          <span className="text-xs text-cyan-300 bg-cyan-400/10 border border-cyan-400/20 px-4 py-2 rounded-full">
            ● النظام جاهز للتجهيز
          </span>
        </header>

        <div className="p-5 md:p-9 max-w-6xl mx-auto">
          <div className="mb-8">
            <p className="text-cyan-300 text-sm mb-2">SOUL MANAGEMENT</p>
            <h1 className="text-3xl md:text-4xl font-black mb-2">
              {current?.[1]}
            </h1>
            <p className="text-slate-400">تحكم بنظام سيرفرك من مكان واحد</p>
          </div>

          {active === "overview" ? (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
                {[
                  ["اللاعبون", "5", Users],
                  ["الألعاب", "30", Gamepad2],
                  ["الفعاليات", "0", CalendarDays],
                  ["المتصدرون", "10", Trophy]
                ].map(([label, value, Icon]) => (
                  <div key={label} className="bg-[#0D263A] border border-[#193B52] rounded-2xl p-5">
                    <div className="flex justify-between text-slate-400 mb-5">
                      {label}<Icon size={20} className="text-cyan-300" />
                    </div>
                    <div className="text-3xl font-black">{value}</div>
                  </div>
                ))}
              </div>

              <div className="bg-[#0D263A] border border-[#193B52] rounded-2xl p-6">
                <h3 className="font-bold text-lg mb-5">لاعبو SoulBot</h3>
                <div className="space-y-3">
                  {["HQSO15", "ابو سعود", "tea", "wesam", "Kiro"].map((name, i) => (
                    <div key={name} className="flex items-center justify-between bg-[#102F47] p-4 rounded-xl">
                      <span className="flex items-center gap-3">
                        <span className="text-cyan-300 font-bold">{i + 1}</span>
                        {name}
                      </span>
                      <span className="text-slate-400 text-sm">بانتظار ربط النقاط</span>
                    </div>
                  ))}
                </div>
              </div>
            </>
          ) : (
            <div className="bg-[#0D263A] border border-[#193B52] rounded-2xl p-8">
              <h3 className="text-xl font-bold mb-2">{current?.[1]}</h3>
              <p className="text-slate-400">
                هذا القسم جاهز للتطوير والربط مع بوت Discord وقاعدة البيانات.
              </p>
            </div>
          )}
        </div>
      </section>
    </main>
  );
                  }
