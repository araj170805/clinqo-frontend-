"use client";

import React, { useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import {
  LayoutGrid,
  Users,
  CalendarDays,
  Stethoscope,
  FileText,
  BarChart3,
  Settings,
  Search,
  Bell,
  ChevronDown,
  ArrowRight,
  IndianRupee,
} from "lucide-react";
import { ClinQoLogo } from "./ClinQoLogo";
import { SMOOTH_EASE } from "./MotionPrimitives";

type SidebarKey =
  | "Overview"
  | "Patients"
  | "Appointments"
  | "Doctors"
  | "Medical Records"
  | "Analytics"
  | "Settings";

const SIDEBAR_ITEMS: {
  key: SidebarKey;
  icon: React.ComponentType<{ className?: string }>;
}[] = [
  { key: "Overview", icon: LayoutGrid },
  { key: "Patients", icon: Users },
  { key: "Appointments", icon: CalendarDays },
  { key: "Doctors", icon: Stethoscope },
  { key: "Medical Records", icon: FileText },
  { key: "Analytics", icon: BarChart3 },
  { key: "Settings", icon: Settings },
];

const SCHEDULE_ROWS = [
  {
    time: "09:00 AM",
    initials: "DS",
    doctor: "Dr. Sharma",
    visit: "General Checkup",
    status: "On Time",
    dotColor: "bg-[#3B82F6]",
    pillClass: "bg-[#EAF5FF] text-[#174A9B]",
  },
  {
    time: "09:30 AM",
    initials: "DM",
    doctor: "Dr. Mehta",
    visit: "Follow-up",
    status: "Confirmed",
    dotColor: "bg-[#174A9B]",
    pillClass: "bg-[#E0EEFF] text-[#174A9B]",
  },
  {
    time: "10:00 AM",
    initials: "DP",
    doctor: "Dr. Patel",
    visit: "Consultation",
    status: "Pending",
    dotColor: "bg-[#64748B]",
    pillClass: "bg-[#F1F5F9] text-[#475569]",
  },
];

function WaveSparkline({
  id,
  stroke,
  fillTop,
  pathD,
  areaD,
}: {
  id: string;
  stroke: string;
  fillTop: string;
  pathD: string;
  areaD: string;
}) {
  return (
    <svg
      viewBox="0 0 110 46"
      className="w-[96px] sm:w-[110px] h-[42px] overflow-visible shrink-0"
      fill="none"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={fillTop} stopOpacity="0.24" />
          <stop offset="100%" stopColor={fillTop} stopOpacity="0" />
        </linearGradient>
      </defs>
      <path d={areaD} fill={`url(#${id})`} />
      <path
        d={pathD}
        stroke={stroke}
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function HeroDashboard() {
  const [activeSidebar, setActiveSidebar] = useState<SidebarKey>("Overview");
  const [range, setRange] = useState<"Last 30 Days" | "Last 7 Days">("Last 30 Days");
  const prefersReducedMotion = useReducedMotion();

  const linePoints =
    range === "Last 30 Days"
      ? [
          { x: 10, y: 82 },
          { x: 42, y: 66 },
          { x: 74, y: 71 },
          { x: 106, y: 50 },
          { x: 138, y: 62 },
          { x: 170, y: 38, highlight: true, label: "2.4k" },
          { x: 202, y: 46 },
          { x: 234, y: 20 },
        ]
      : [
          { x: 10, y: 74 },
          { x: 42, y: 58 },
          { x: 74, y: 64 },
          { x: 106, y: 44 },
          { x: 138, y: 49 },
          { x: 170, y: 30, highlight: true, label: "1.9k" },
          { x: 202, y: 36 },
          { x: 234, y: 18 },
        ];

  const polylinePts = linePoints.map((p) => `${p.x},${p.y}`).join(" ");
  const areaPath = `M ${linePoints[0].x},${linePoints[0].y} ${linePoints
    .slice(1)
    .map((p) => `L ${p.x},${p.y}`)
    .join(" ")} L 234,102 L 10,102 Z`;

  return (
    <motion.div
      initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 24, scale: 0.985 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.75, delay: 0.16, ease: SMOOTH_EASE }}
      className="relative mx-auto w-full"
    >
      {/* Frosted Translucent Glass Shell matching the reference screenshot */}
      <div className="rounded-[24px] sm:rounded-[28px] bg-white/65 p-1.5 sm:p-2 border border-white/90 shadow-[0_32px_90px_-20px_rgba(16,27,53,0.16)] backdrop-blur-xl">
        <div className="rounded-[18px] sm:rounded-[22px] bg-[#FAFBFD]/90 border border-white/80 overflow-hidden font-ui">
          <div className="flex flex-col md:flex-row">
            {/* Left Frosted Sidebar */}
            <aside className="w-full md:w-[196px] shrink-0 bg-white/65 backdrop-blur-md border-b md:border-b-0 md:border-r border-[#EAEEF4]/80 p-3.5 sm:p-4">
              <div className="px-2 pb-3.5 md:pb-5 flex items-center justify-between">
                <ClinQoLogo size="sm" />
              </div>

              <nav
                aria-label="Dashboard preview sidebar"
                className="flex md:flex-col gap-1 overflow-x-auto pb-1 md:pb-0 no-scrollbar"
              >
                {SIDEBAR_ITEMS.map((item) => {
                  const Icon = item.icon;
                  const isActive = activeSidebar === item.key;
                  return (
                    <button
                      key={item.key}
                      type="button"
                      onClick={() => setActiveSidebar(item.key)}
                      className={`flex items-center gap-2.5 rounded-xl px-3.5 py-2.5 text-[13px] transition-all whitespace-nowrap shrink-0 cursor-pointer ${
                        isActive
                          ? "bg-gradient-to-r from-[#FEECEC] to-[#FFF6F6] text-[#DF555B] font-semibold shadow-[0_2px_10px_-4px_rgba(230,107,112,0.3)]"
                          : "text-[#3B465E] hover:bg-white/80 hover:text-[#071A40] font-medium"
                      }`}
                    >
                      <Icon
                        className={`h-4 w-4 ${
                          isActive ? "text-[#DF555B]" : "text-[#64748B]"
                        }`}
                      />
                      <span>{item.key === "Overview" ? "Dashboard" : item.key}</span>
                    </button>
                  );
                })}
              </nav>
            </aside>

            {/* Right Main Panel */}
            <div className="flex-1 bg-[#F8FAFD]/85 p-4 sm:p-5 lg:p-6">
              {/* Top Search & Profile Bar */}
              <div className="flex items-center justify-between gap-3">
                <div className="flex flex-1 items-center gap-2.5 rounded-xl bg-white/90 border border-[#EAEEF4] px-3.5 py-2 max-w-[460px]">
                  <Search className="h-3.5 w-3.5 text-[#94A3B8] shrink-0" />
                  <span className="text-[12.5px] text-[#94A3B8] truncate">
                    Search anything...
                  </span>
                </div>

                <div className="flex items-center gap-3 shrink-0">
                  <div className="relative flex h-9 w-9 items-center justify-center rounded-full bg-white border border-[#EAEEF4] text-[#475569]">
                    <Bell className="h-4 w-4" />
                    <span className="absolute -top-0.5 -right-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-[#E66B70] text-[9.5px] font-bold text-white">
                      3
                    </span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#174A9B] text-[11px] font-semibold text-white">
                      DR
                    </div>
                    <ChevronDown className="h-3.5 w-3.5 text-[#64748B]" />
                  </div>
                </div>
              </div>

              <AnimatePresence mode="wait">
                {activeSidebar === "Overview" ? (
                  <motion.div
                    key="dashboard-overview"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.2 }}
                    className="mt-4 space-y-4"
                  >
                    {/* Top Row: 3 KPI Cards with Area Wave Sparklines */}
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
                      {/* KPI 1 */}
                      <div className="rounded-2xl bg-white border border-[#EAEEF4] p-4 shadow-[0_6px_20px_-10px_rgba(16,27,53,0.06)]">
                        <div className="flex items-center justify-between gap-2">
                          <div>
                            <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#EAF5FF] text-[#3B82F6]">
                              <Users className="h-4 w-4" />
                            </div>
                            <p className="mt-2.5 font-display text-[22px] font-bold tracking-[-0.02em] text-[#071A40]">
                              2,480
                            </p>
                            <p className="text-[11px] font-medium text-[#697386]">
                              Total Patients
                            </p>
                          </div>
                          <div className="flex flex-col items-end">
                            <WaveSparkline
                              id="spark-blue-1"
                              stroke="#60A5FA"
                              fillTop="#60A5FA"
                              pathD="M2,38 C16,32 22,22 36,24 C48,26 56,14 70,17 C84,20 92,8 106,5"
                              areaD="M2,38 C16,32 22,22 36,24 C48,26 56,14 70,17 C84,20 92,8 106,5 L106,44 L2,44 Z"
                            />
                            <span className="mt-1 text-[10.5px] font-semibold text-[#174A9B]">
                              ↑ 12%
                            </span>
                          </div>
                        </div>
                      </div>

                      {/* KPI 2 */}
                      <div className="rounded-2xl bg-white border border-[#EAEEF4] p-4 shadow-[0_6px_20px_-10px_rgba(16,27,53,0.06)]">
                        <div className="flex items-center justify-between gap-2">
                          <div>
                            <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#FFF1F2] text-[#E66B70]">
                              <CalendarDays className="h-4 w-4" />
                            </div>
                            <p className="mt-2.5 font-display text-[22px] font-bold tracking-[-0.02em] text-[#071A40]">
                              328
                            </p>
                            <p className="text-[11px] font-medium text-[#697386]">
                              Appointments Today
                            </p>
                          </div>
                          <div className="flex flex-col items-end">
                            <WaveSparkline
                              id="spark-coral"
                              stroke="#E66B70"
                              fillTop="#E66B70"
                              pathD="M2,36 C16,28 24,33 38,22 C50,14 62,25 76,16 C88,10 96,12 106,6"
                              areaD="M2,36 C16,28 24,33 38,22 C50,14 62,25 76,16 C88,10 96,12 106,6 L106,44 L2,44 Z"
                            />
                            <span className="mt-1 text-[10.5px] font-semibold text-[#174A9B]">
                              ↑ 8%
                            </span>
                          </div>
                        </div>
                      </div>

                      {/* KPI 3 */}
                      <div className="rounded-2xl bg-white border border-[#EAEEF4] p-4 shadow-[0_6px_20px_-10px_rgba(16,27,53,0.06)]">
                        <div className="flex items-center justify-between gap-2">
                          <div>
                            <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#EAF5FF] text-[#174A9B]">
                              <IndianRupee className="h-4 w-4" />
                            </div>
                            <p className="mt-2.5 font-display text-[22px] font-bold tracking-[-0.02em] text-[#071A40]">
                              ₹4.8L
                            </p>
                            <p className="text-[11px] font-medium text-[#697386]">
                              Revenue This Month
                            </p>
                          </div>
                          <div className="flex flex-col items-end">
                            <WaveSparkline
                              id="spark-blue-2"
                              stroke="#3B82F6"
                              fillTop="#3B82F6"
                              pathD="M2,39 C18,34 26,20 40,26 C52,30 62,15 76,18 C88,20 96,9 106,4"
                              areaD="M2,39 C18,34 26,20 40,26 C52,30 62,15 76,18 C88,20 96,9 106,4 L106,44 L2,44 Z"
                            />
                            <span className="mt-1 text-[10.5px] font-semibold text-[#174A9B]">
                              ↑ 16%
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Bottom Row: 3 Cards (Today's Schedule | Patient Analytics | Appointment Status) */}
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-3.5">
                      {/* Card 1: Today's Schedule */}
                      <div className="lg:col-span-4 rounded-2xl bg-white border border-[#EAEEF4] p-4 shadow-[0_6px_20px_-10px_rgba(16,27,53,0.06)]">
                        <div className="flex items-center justify-between">
                          <h3 className="text-[12.5px] font-bold text-[#071A40]">
                            Today&apos;s Schedule
                          </h3>
                          <button
                            type="button"
                            onClick={() => setActiveSidebar("Appointments")}
                            className="inline-flex items-center gap-1 text-[11px] font-medium text-[#475569] hover:text-[#174A9B] cursor-pointer"
                          >
                            <span>View All</span>
                            <ArrowRight className="h-3 w-3" />
                          </button>
                        </div>

                        <div className="mt-3.5 space-y-3">
                          {SCHEDULE_ROWS.map((row) => (
                            <div
                              key={row.time}
                              className="flex items-center justify-between gap-2"
                            >
                              <div className="flex items-center gap-2 min-w-0">
                                <span
                                  className={`h-1.5 w-1.5 rounded-full shrink-0 ${row.dotColor}`}
                                />
                                <span className="text-[10.5px] font-medium text-[#697386] whitespace-nowrap">
                                  {row.time}
                                </span>
                                <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#EEF2FA] text-[10px] font-bold text-[#174A9B]">
                                  {row.initials}
                                </div>
                                <div className="min-w-0">
                                  <p className="text-[11.5px] font-semibold text-[#071A40] truncate">
                                    {row.doctor}
                                  </p>
                                  <p className="text-[10px] text-[#697386] truncate">
                                    {row.visit}
                                  </p>
                                </div>
                              </div>
                              <span
                                className={`rounded-md px-2 py-0.5 text-[10px] font-semibold shrink-0 ${row.pillClass}`}
                              >
                                {row.status}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Card 2: Patient Analytics Line Chart */}
                      <div className="lg:col-span-4 rounded-2xl bg-white border border-[#EAEEF4] p-4 shadow-[0_6px_20px_-10px_rgba(16,27,53,0.06)] flex flex-col justify-between">
                        <div className="flex items-center justify-between gap-2">
                          <h3 className="text-[12.5px] font-bold text-[#071A40]">
                            Patient Analytics
                          </h3>
                          <button
                            type="button"
                            onClick={() =>
                              setRange((prev) =>
                                prev === "Last 30 Days" ? "Last 7 Days" : "Last 30 Days"
                              )
                            }
                            className="inline-flex items-center gap-1 rounded-lg border border-[#EAEEF4] bg-[#F8FAFD] px-2 py-1 text-[10px] font-medium text-[#475569] hover:border-[#174A9B]/30 cursor-pointer"
                          >
                            <span>{range}</span>
                            <ChevronDown className="h-3 w-3" />
                          </button>
                        </div>

                        <div className="mt-3 relative">
                          <div className="flex">
                            <div className="flex flex-col justify-between pr-2 py-1 text-[9.5px] text-[#94A3B8] h-[112px]">
                              <span>3k</span>
                              <span>2k</span>
                              <span>1k</span>
                              <span>0</span>
                            </div>
                            <div className="flex-1">
                              <svg
                                viewBox="0 0 244 108"
                                className="w-full h-[112px] overflow-visible"
                              >
                                <defs>
                                  <linearGradient
                                    id="patient-area-grad"
                                    x1="0"
                                    y1="0"
                                    x2="0"
                                    y2="1"
                                  >
                                    <stop
                                      offset="0%"
                                      stopColor="#3B82F6"
                                      stopOpacity="0.22"
                                    />
                                    <stop
                                      offset="100%"
                                      stopColor="#3B82F6"
                                      stopOpacity="0.01"
                                    />
                                  </linearGradient>
                                </defs>

                                {[20, 46, 72, 98].map((y) => (
                                  <line
                                    key={y}
                                    x1="0"
                                    y1={y}
                                    x2="242"
                                    y2={y}
                                    stroke="#F1F5F9"
                                    strokeWidth="1"
                                  />
                                ))}

                                <path d={areaPath} fill="url(#patient-area-grad)" />
                                <polyline
                                  fill="none"
                                  stroke="#2563EB"
                                  strokeWidth="2"
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                  points={polylinePts}
                                />

                                {linePoints.map((pt) => (
                                  <g key={pt.x}>
                                    <circle
                                      cx={pt.x}
                                      cy={pt.y}
                                      r={pt.highlight ? 4 : 2.6}
                                      fill={pt.highlight ? "#174A9B" : "#FFFFFF"}
                                      stroke="#2563EB"
                                      strokeWidth="2"
                                    />
                                    {pt.highlight && pt.label && (
                                      <g transform={`translate(${pt.x - 19}, ${pt.y - 26})`}>
                                        <rect
                                          width="38"
                                          height="18"
                                          rx="6"
                                          fill="#071A40"
                                        />
                                        <text
                                          x="19"
                                          y="12"
                                          textAnchor="middle"
                                          fill="#FFFFFF"
                                          fontSize="9"
                                          fontWeight="600"
                                        >
                                          {pt.label}
                                        </text>
                                      </g>
                                    )}
                                  </g>
                                ))}
                              </svg>
                            </div>
                          </div>

                          <div className="mt-1 flex justify-between pl-6 text-[9.5px] text-[#94A3B8]">
                            {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map(
                              (d) => (
                                <span key={d}>{d}</span>
                              )
                            )}
                          </div>
                        </div>
                      </div>

                      {/* Card 3: Appointment Status Donut */}
                      <div className="lg:col-span-4 rounded-2xl bg-white border border-[#EAEEF4] p-4 shadow-[0_6px_20px_-10px_rgba(16,27,53,0.06)] flex flex-col justify-between">
                        <h3 className="text-[12.5px] font-bold text-[#071A40]">
                          Appointment Status
                        </h3>

                        <div className="my-2 flex items-center justify-between gap-3">
                          <div className="relative h-[106px] w-[106px] shrink-0 flex items-center justify-center">
                            <svg
                              viewBox="0 0 110 110"
                              className="h-full w-full -rotate-90"
                              aria-label="Appointment status donut"
                            >
                              <circle
                                cx="55"
                                cy="55"
                                r="40"
                                fill="none"
                                stroke="#E2E8F0"
                                strokeWidth="13"
                              />
                              {/* Completed 86% (Blue) */}
                              <motion.circle
                                cx="55"
                                cy="55"
                                r="40"
                                fill="none"
                                stroke="#2563EB"
                                strokeWidth="13"
                                strokeLinecap="round"
                                strokeDasharray="251.3"
                                initial={{ strokeDashoffset: 251.3 }}
                                animate={{
                                  strokeDashoffset: 251.3 * (1 - 0.74),
                                }}
                                transition={{ duration: 0.85, ease: "easeOut" }}
                              />
                              {/* Cancelled 8% (Coral) */}
                              <circle
                                cx="55"
                                cy="55"
                                r="40"
                                fill="none"
                                stroke="#E66B70"
                                strokeWidth="13"
                                strokeDasharray="24 251.3"
                                strokeDashoffset="-194"
                              />
                            </svg>
                            <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                              <span className="font-display text-[17px] font-extrabold text-[#071A40] leading-none">
                                86%
                              </span>
                              <span className="mt-0.5 text-[9.5px] text-[#697386]">
                                Completed
                              </span>
                            </div>
                          </div>

                          {/* Right Side Legend */}
                          <div className="flex-1 space-y-2 text-[11px]">
                            <div className="flex items-center justify-between gap-1.5">
                              <span className="flex items-center gap-1.5 text-[#3B465E]">
                                <span className="h-2 w-2 rounded-full bg-[#2563EB]" />
                                Completed
                              </span>
                              <span className="font-bold text-[#071A40]">86%</span>
                            </div>
                            <div className="flex items-center justify-between gap-1.5">
                              <span className="flex items-center gap-1.5 text-[#3B465E]">
                                <span className="h-2 w-2 rounded-full bg-[#E66B70]" />
                                Cancelled
                              </span>
                              <span className="font-bold text-[#071A40]">8%</span>
                            </div>
                            <div className="flex items-center justify-between gap-1.5">
                              <span className="flex items-center gap-1.5 text-[#3B465E]">
                                <span className="h-2 w-2 rounded-full bg-[#CBD5E1]" />
                                Rescheduled
                              </span>
                              <span className="font-bold text-[#071A40]">6%</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ) : (
                  <motion.div
                    key={activeSidebar}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.2 }}
                    className="mt-4 rounded-2xl border border-[#EAEEF4] bg-white p-5 min-h-[296px] flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center justify-between">
                        <div>
                          <span className="rounded-full bg-[#EAF5FF] px-2.5 py-0.5 text-[10.5px] font-semibold text-[#174A9B]">
                            Module Preview
                          </span>
                          <h3 className="mt-2 font-display text-[17px] font-bold text-[#071A40]">
                            {activeSidebar} Workspace
                          </h3>
                        </div>
                        <button
                          type="button"
                          onClick={() => setActiveSidebar("Overview")}
                          className="rounded-full border border-[#EAEEF4] bg-[#F8FAFD] px-3 py-1.5 text-[11px] font-semibold text-[#174A9B] hover:bg-[#EAF5FF] transition cursor-pointer"
                        >
                          Back to Dashboard
                        </button>
                      </div>

                      <div className="mt-4 divide-y divide-[#EAEEF4] rounded-xl border border-[#EAEEF4] bg-[#F8FAFD] px-4">
                        {SCHEDULE_ROWS.map((row) => (
                          <div
                            key={row.time}
                            className="flex items-center justify-between py-3 text-[12px]"
                          >
                            <div className="flex items-center gap-3">
                              <span className="font-semibold text-[#174A9B]">{row.time}</span>
                              <span className="font-semibold text-[#071A40]">{row.doctor}</span>
                              <span className="text-[#697386] hidden sm:inline">
                                • {row.visit}
                              </span>
                            </div>
                            <span
                              className={`rounded-md px-2.5 py-0.5 text-[10.5px] font-semibold ${row.pillClass}`}
                            >
                              {row.status}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <p className="mt-4 text-[11px] text-[#697386]">
                      ClinQo Workspace Preview • Illustrative sample clinic data
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
