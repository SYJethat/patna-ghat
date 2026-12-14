"use client";

import {
  Bell,
  Calendar,
  FileImage,
  Hammer,
  Inbox,
  LayoutDashboard,
  LogOut,
  Shield,
  Trash2,
  Upload,
} from "lucide-react";
import Link from "next/link";
import { useEffect, useState, type FormEvent } from "react";
import type { ComplaintRecord, PortalStoreData } from "@/services/portal.service";

interface AdminUser {
  userId: string;
  email: string;
  role: string;
  nameHi: string;
  nameEn: string;
}

type AdminTab = "overview" | "notices" | "meetings" | "works" | "gallery" | "complaints";

export default function AdminPortalPage() {
  const [lang, setLang] = useState<"hi" | "en">("hi");
  const isHi = lang === "hi";
  const [user, setUser] = useState<AdminUser | null>(null);
  const [checkingAuth, setCheckingAuth] = useState(true);
  const [tab, setTab] = useState<AdminTab>("overview");
  const [store, setStore] = useState<PortalStoreData | null>(null);
  const [complaints, setComplaints] = useState<ComplaintRecord[]>([]);

  // Login form
  const [email, setEmail] = useState("admin@patnagp.gov.in");
  const [password, setPassword] = useState("");
  const [loginError, setLoginError] = useState<string | null>(null);

  // Notice form
  const [nTitleHi, setNTitleHi] = useState("");
  const [nTitleEn, setNTitleEn] = useState("");
  const [nDescHi, setNDescHi] = useState("");
  const [nDescEn, setNDescEn] = useState("");

  // Meeting form
  const [mTitleHi, setMTitleHi] = useState("");
  const [mTitleEn, setMTitleEn] = useState("");
  const [mAgendaHi, setMAgendaHi] = useState("");
  const [mAgendaEn, setMAgendaEn] = useState("");
  const [mDate, setMDate] = useState("2026-12-25");
  const [mUrl, setMUrl] = useState("");

  // Work form
  const [wTitleHi, setWTitleHi] = useState("");
  const [wTitleEn, setWTitleEn] = useState("");
  const [wDescHi, setWDescHi] = useState("");
  const [wDescEn, setWDescEn] = useState("");
  const [wCategory, setWCategory] = useState<"ROADS" | "WATER" | "LIGHTS" | "SANITATION" | "OTHER">("ROADS");
  const [wStatus, setWStatus] = useState<"COMPLETED" | "ONGOING" | "PROPOSED">("ONGOING");

  // Gallery form
  const [gCat, setGCat] = useState("village-overview");
  const [gType, setGType] = useState<"IMAGE" | "VIDEO" | "YOUTUBE">("IMAGE");
  const [gUrl, setGUrl] = useState("");
  const [gCapHi, setGCapHi] = useState("");
  const [gCapEn, setGCapEn] = useState("");
  const [uploading, setUploading] = useState(false);

  const loadData = async () => {
    const [portalRes, cmpRes] = await Promise.all([
      fetch("/api/portal"),
      fetch("/api/complaints"),
    ]);
    if (portalRes.ok) {
      const pJson = (await portalRes.json()) as PortalStoreData;
      setStore(pJson);
    }
    if (cmpRes.ok) {
      const cJson = (await cmpRes.json()) as { complaints: ComplaintRecord[] };
      setComplaints(cJson.complaints || []);
    }
  };

  useEffect(() => {
    (async () => {
      try {
        const res = await fetch("/api/auth/me");
        if (res.ok) {
          const json = (await res.json()) as { user: AdminUser };
          setUser(json.user);
          await loadData();
        }
      } finally {
        setCheckingAuth(false);
      }
    })();
  }, []);

  const handleLogin = async (e: FormEvent) => {
    e.preventDefault();
    setLoginError(null);
    const res = await fetch("/api/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    });
    if (!res.ok) {
      setLoginError(isHi ? "अमान्य ईमेल या पासवर्ड।" : "Invalid email or password.");
      return;
    }
    const json = (await res.json()) as { user: AdminUser };
    setUser(json.user);
    await loadData();
  };

  const handleLogout = async () => {
    await fetch("/api/auth/logout", { method: "POST" });
    setUser(null);
  };

  const handleCreateNotice = async (e: FormEvent) => {
    e.preventDefault();
    const res = await fetch("/api/admin/notices", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        titleHi: nTitleHi,
        titleEn: nTitleEn,
        descriptionHi: nDescHi,
        descriptionEn: nDescEn,
      }),
    });
    if (res.ok) {
      setNTitleHi("");
      setNTitleEn("");
      setNDescHi("");
      setNDescEn("");
      await loadData();
    }
  };

  const handleDeleteNotice = async (id: string) => {
    await fetch(`/api/admin/notices?id=${encodeURIComponent(id)}`, { method: "DELETE" });
    await loadData();
  };

  const handleCreateMeeting = async (e: FormEvent) => {
    e.preventDefault();
    const res = await fetch("/api/admin/meetings", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        titleHi: mTitleHi,
        titleEn: mTitleEn,
        agendaHi: mAgendaHi,
        agendaEn: mAgendaEn,
        venueHi: "पंचायत भवन, पटना",
        venueEn: "Panchayat Bhawan, Patna",
        meetingDate: mDate,
        status: "UPCOMING",
        externalUrl: mUrl || null,
      }),
    });
    if (res.ok) {
      setMTitleHi("");
      setMTitleEn("");
      setMAgendaHi("");
      setMAgendaEn("");
      setMUrl("");
      await loadData();
    }
  };

  const handleDeleteMeeting = async (id: string) => {
    await fetch(`/api/admin/meetings?id=${encodeURIComponent(id)}`, { method: "DELETE" });
    await loadData();
  };

  const handleCreateWork = async (e: FormEvent) => {
    e.preventDefault();
    const res = await fetch("/api/admin/works", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        titleHi: wTitleHi,
        titleEn: wTitleEn,
        descriptionHi: wDescHi,
        descriptionEn: wDescEn,
        category: wCategory,
        status: wStatus,
      }),
    });
    if (res.ok) {
      setWTitleHi("");
      setWTitleEn("");
      setWDescHi("");
      setWDescEn("");
      await loadData();
    }
  };

  const handleDeleteWork = async (id: string) => {
    await fetch(`/api/admin/works?id=${encodeURIComponent(id)}`, { method: "DELETE" });
    await loadData();
  };

  const handleFileUpload = async (file: File | undefined) => {
    if (!file) return;
    setUploading(true);
    try {
      const fd = new FormData();
      fd.append("file", file);
      const res = await fetch("/api/upload", { method: "POST", body: fd });
      if (res.ok) {
        const json = (await res.json()) as { url: string };
        setGUrl(json.url);
      }
    } finally {
      setUploading(false);
    }
  };

  const handleCreateGallery = async (e: FormEvent) => {
    e.preventDefault();
    const res = await fetch("/api/admin/gallery", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        categorySlug: gCat,
        mediaType: gType,
        url: gUrl,
        captionHi: gCapHi,
        captionEn: gCapEn,
      }),
    });
    if (res.ok) {
      setGUrl("");
      setGCapHi("");
      setGCapEn("");
      await loadData();
    }
  };

  const handleDeleteGallery = async (id: string) => {
    await fetch(`/api/admin/gallery?id=${encodeURIComponent(id)}`, { method: "DELETE" });
    await loadData();
  };

  const handleComplaintStatus = async (id: string, status: ComplaintRecord["status"]) => {
    await fetch(`/api/complaints?id=${encodeURIComponent(id)}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        status,
        remarksHi: `प्रशासन द्वारा स्थिति अपडेट: ${status}`,
        remarksEn: `Status updated by administrator: ${status}`,
      }),
    });
    await loadData();
  };

  if (checkingAuth) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#FFFBF5] text-sm text-stone-600">
        {isHi ? "लोड हो रहा है..." : "Loading..."}
      </div>
    );
  }

  if (!user) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#FFFBF5] px-4">
        <div className="w-full max-w-md rounded-2xl border border-stone-200 bg-white p-8 shadow-sm">
          <div className="flex items-center justify-between">
            <div className="inline-flex items-center gap-2 text-xs font-bold text-[#7F1D1D]">
              <Shield className="h-4 w-4 text-[#F59E0B]" />
              {isHi ? "ग्राम पंचायत एडमिन लॉगिन" : "Gram Panchayat Admin Login"}
            </div>
            <button
              type="button"
              onClick={() => setLang(isHi ? "en" : "hi")}
              className="rounded border border-stone-300 px-2 py-0.5 text-[11px] font-semibold"
            >
              {isHi ? "English" : "हिन्दी"}
            </button>
          </div>
          <h1 className="mt-3 text-xl font-bold text-stone-900">
            {isHi ? "पंचायत भवन (ग्राम सचिवालय), पटना" : "Panchayat Bhawan, Patna"}
          </h1>
          {loginError && (
            <p className="mt-3 rounded-lg bg-red-50 p-2.5 text-xs text-red-700">{loginError}</p>
          )}
          <form onSubmit={handleLogin} className="mt-5 space-y-3.5 text-xs">
            <div>
              <label className="block font-semibold text-stone-700">
                {isHi ? "ईमेल" : "Email"}
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="mt-1 w-full rounded-lg border border-stone-300 px-3 py-2 focus:border-[#C2410C] focus:outline-none"
              />
            </div>
            <div>
              <label className="block font-semibold text-stone-700">
                {isHi ? "पासवर्ड" : "Password"}
              </label>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="ChangeMe@2026"
                className="mt-1 w-full rounded-lg border border-stone-300 px-3 py-2 focus:border-[#C2410C] focus:outline-none"
              />
            </div>
            <button
              type="submit"
              className="w-full rounded-lg bg-[#7F1D1D] py-2.5 font-semibold text-white hover:bg-[#C2410C]"
            >
              {isHi ? "लॉगिन करें" : "Sign In"}
            </button>
          </form>
          <div className="mt-4 text-center">
            <Link href="/hi" className="text-xs font-medium text-[#C2410C] hover:underline">
              ← {isHi ? "वेबसाइट पर वापस जाएं" : "Back to Public Website"}
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#FFFBF5]">
      {/* Admin Topbar */}
      <header className="border-b border-red-900/20 bg-[#7F1D1D] text-white">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6 lg:px-8">
          <div>
            <p className="text-xs font-bold text-[#F59E0B]">
              {isHi ? "एडमिन डैशबोर्ड · ग्राम पंचायत पटना" : "Admin Dashboard · Gram Panchayat Patna"}
            </p>
            <p className="text-[11px] text-orange-100">
              {isHi ? user.nameHi : user.nameEn} ({user.role})
            </p>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setLang(isHi ? "en" : "hi")}
              className="rounded-lg bg-white/10 px-3 py-1.5 text-xs font-semibold hover:bg-white/20"
            >
              {isHi ? "English" : "हिन्दी"}
            </button>
            <Link
              href={`/${lang}`}
              className="rounded-lg bg-[#F59E0B] px-3 py-1.5 text-xs font-bold text-stone-950"
            >
              {isHi ? "पोर्टल देखें" : "View Website"}
            </Link>
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-1 rounded-lg bg-red-600/80 px-3 py-1.5 text-xs font-semibold hover:bg-red-600"
            >
              <LogOut className="h-3.5 w-3.5" />
              {isHi ? "लॉगआउट" : "Logout"}
            </button>
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {/* Navigation Tabs */}
        <div className="flex flex-wrap gap-2">
          {[
            { id: "overview", icon: LayoutDashboard, hi: "डैशबोर्ड", en: "Overview" },
            { id: "notices", icon: Bell, hi: "नोटिस", en: "Notices" },
            { id: "meetings", icon: Calendar, hi: "बैठकें", en: "Meetings" },
            { id: "works", icon: Hammer, hi: "विकास कार्य", en: "Works" },
            { id: "gallery", icon: FileImage, hi: "गैलरी", en: "Gallery" },
            { id: "complaints", icon: Inbox, hi: "शिकायतें", en: "Complaints" },
          ].map((t) => {
            const Icon = t.icon;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => setTab(t.id as AdminTab)}
                className={`inline-flex items-center gap-1.5 rounded-lg px-4 py-2 text-xs font-semibold transition ${
                  tab === t.id
                    ? "bg-[#7F1D1D] text-white"
                    : "border border-stone-300 bg-white text-stone-700 hover:bg-stone-100"
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                {isHi ? t.hi : t.en}
              </button>
            );
          })}
        </div>

        {/* Overview */}
        {tab === "overview" && store && (
          <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
            {[
              { hi: "कुल नोटिस", en: "Total Notices", val: store.notices.length },
              { hi: "कुल बैठकें", en: "Total Meetings", val: store.meetings.length },
              { hi: "विकास कार्य", en: "Projects", val: store.projects.length },
              { hi: "गैलरी मीडिया", en: "Gallery Media", val: store.galleryMedia.length },
              { hi: "कुल शिकायतें", en: "Complaints", val: complaints.length },
            ].map((stat) => (
              <div key={stat.en} className="rounded-xl border border-stone-200 bg-white p-5 shadow-2xs">
                <p className="text-xs font-medium text-stone-500">{isHi ? stat.hi : stat.en}</p>
                <p className="mt-1 text-3xl font-bold text-[#7F1D1D]">{stat.val}</p>
              </div>
            ))}
          </div>
        )}

        {/* Notices CRUD */}
        {tab === "notices" && store && (
          <div className="mt-6 grid gap-6 lg:grid-cols-2">
            <form onSubmit={handleCreateNotice} className="space-y-3 rounded-2xl border border-stone-200 bg-white p-6 text-xs">
              <h2 className="text-base font-bold text-[#7F1D1D]">
                {isHi ? "नया नोटिस जोड़ें" : "Add Notice"}
              </h2>
              <input required value={nTitleHi} onChange={(e) => setNTitleHi(e.target.value)} placeholder="शीर्षक (हिन्दी) *" className="w-full rounded-lg border border-stone-300 px-3 py-2" />
              <input required value={nTitleEn} onChange={(e) => setNTitleEn(e.target.value)} placeholder="Title (English) *" className="w-full rounded-lg border border-stone-300 px-3 py-2" />
              <textarea required rows={2} value={nDescHi} onChange={(e) => setNDescHi(e.target.value)} placeholder="विवरण (हिन्दी) *" className="w-full rounded-lg border border-stone-300 px-3 py-2" />
              <textarea required rows={2} value={nDescEn} onChange={(e) => setNDescEn(e.target.value)} placeholder="Description (English) *" className="w-full rounded-lg border border-stone-300 px-3 py-2" />
              <button type="submit" className="rounded-lg bg-[#C2410C] px-4 py-2 font-semibold text-white">
                {isHi ? "प्रकाशित करें" : "Publish Notice"}
              </button>
            </form>
            <div className="space-y-3">
              {store.notices.map((n) => (
                <div key={n.id} className="flex items-start justify-between gap-3 rounded-xl border border-stone-200 bg-white p-4 text-xs">
                  <div>
                    <p className="font-bold text-stone-900">{isHi ? n.titleHi : n.titleEn}</p>
                    <p className="mt-1 text-stone-600">{isHi ? n.descriptionHi : n.descriptionEn}</p>
                  </div>
                  <button type="button" onClick={() => handleDeleteNotice(n.id)} className="text-red-600 hover:underline">
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Meetings CRUD */}
        {tab === "meetings" && store && (
          <div className="mt-6 grid gap-6 lg:grid-cols-2">
            <form onSubmit={handleCreateMeeting} className="space-y-3 rounded-2xl border border-stone-200 bg-white p-6 text-xs">
              <h2 className="text-base font-bold text-[#7F1D1D]">
                {isHi ? "नई बैठक जोड़ें" : "Create Meeting"}
              </h2>
              <input required value={mTitleHi} onChange={(e) => setMTitleHi(e.target.value)} placeholder="बैठक विषय (हिन्दी) *" className="w-full rounded-lg border border-stone-300 px-3 py-2" />
              <input required value={mTitleEn} onChange={(e) => setMTitleEn(e.target.value)} placeholder="Meeting Title (English) *" className="w-full rounded-lg border border-stone-300 px-3 py-2" />
              <textarea required rows={2} value={mAgendaHi} onChange={(e) => setMAgendaHi(e.target.value)} placeholder="एजेंडा (हिन्दी) *" className="w-full rounded-lg border border-stone-300 px-3 py-2" />
              <textarea required rows={2} value={mAgendaEn} onChange={(e) => setMAgendaEn(e.target.value)} placeholder="Agenda (English) *" className="w-full rounded-lg border border-stone-300 px-3 py-2" />
              <input type="date" value={mDate} onChange={(e) => setMDate(e.target.value)} className="w-full rounded-lg border border-stone-300 px-3 py-2" />
              <input type="url" value={mUrl} onChange={(e) => setMUrl(e.target.value)} placeholder="External Meeting URL (Optional, e.g. Google Meet)" className="w-full rounded-lg border border-stone-300 px-3 py-2" />
              <button type="submit" className="rounded-lg bg-[#C2410C] px-4 py-2 font-semibold text-white">
                {isHi ? "बैठक जोड़ें" : "Save Meeting"}
              </button>
            </form>
            <div className="space-y-3">
              {store.meetings.map((m) => (
                <div key={m.id} className="flex items-start justify-between gap-3 rounded-xl border border-stone-200 bg-white p-4 text-xs">
                  <div>
                    <p className="font-bold text-stone-900">{isHi ? m.titleHi : m.titleEn}</p>
                    <p className="mt-1 text-stone-600">{isHi ? m.agendaHi : m.agendaEn}</p>
                  </div>
                  <button type="button" onClick={() => handleDeleteMeeting(m.id)} className="text-red-600">
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Works CRUD */}
        {tab === "works" && store && (
          <div className="mt-6 grid gap-6 lg:grid-cols-2">
            <form onSubmit={handleCreateWork} className="space-y-3 rounded-2xl border border-stone-200 bg-white p-6 text-xs">
              <h2 className="text-base font-bold text-[#7F1D1D]">
                {isHi ? "नया विकास कार्य जोड़ें" : "Add Development Project"}
              </h2>
              <input required value={wTitleHi} onChange={(e) => setWTitleHi(e.target.value)} placeholder="कार्य का नाम (हिन्दी) *" className="w-full rounded-lg border border-stone-300 px-3 py-2" />
              <input required value={wTitleEn} onChange={(e) => setWTitleEn(e.target.value)} placeholder="Project Title (English) *" className="w-full rounded-lg border border-stone-300 px-3 py-2" />
              <textarea required rows={2} value={wDescHi} onChange={(e) => setWDescHi(e.target.value)} placeholder="विवरण (हिन्दी) *" className="w-full rounded-lg border border-stone-300 px-3 py-2" />
              <textarea required rows={2} value={wDescEn} onChange={(e) => setWDescEn(e.target.value)} placeholder="Description (English) *" className="w-full rounded-lg border border-stone-300 px-3 py-2" />
              <div className="grid grid-cols-2 gap-2">
                <select value={wCategory} onChange={(e) => setWCategory(e.target.value as typeof wCategory)} className="rounded-lg border border-stone-300 bg-white px-3 py-2">
                  <option value="ROADS">ROADS</option>
                  <option value="WATER">WATER</option>
                  <option value="LIGHTS">LIGHTS</option>
                  <option value="SANITATION">SANITATION</option>
                  <option value="OTHER">OTHER</option>
                </select>
                <select value={wStatus} onChange={(e) => setWStatus(e.target.value as typeof wStatus)} className="rounded-lg border border-stone-300 bg-white px-3 py-2">
                  <option value="ONGOING">ONGOING</option>
                  <option value="COMPLETED">COMPLETED</option>
                  <option value="PROPOSED">PROPOSED</option>
                </select>
              </div>
              <button type="submit" className="rounded-lg bg-[#C2410C] px-4 py-2 font-semibold text-white">
                {isHi ? "कार्य जोड़ें" : "Save Project"}
              </button>
            </form>
            <div className="space-y-3">
              {store.projects.map((p) => (
                <div key={p.id} className="flex items-start justify-between gap-3 rounded-xl border border-stone-200 bg-white p-4 text-xs">
                  <div>
                    <p className="font-bold text-stone-900">{isHi ? p.titleHi : p.titleEn}</p>
                    <p className="mt-1 text-stone-600">{p.category} · {p.status}</p>
                  </div>
                  <button type="button" onClick={() => handleDeleteWork(p.id)} className="text-red-600">
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Gallery CRUD */}
        {tab === "gallery" && store && (
          <div className="mt-6 grid gap-6 lg:grid-cols-2">
            <form onSubmit={handleCreateGallery} className="space-y-3 rounded-2xl border border-stone-200 bg-white p-6 text-xs">
              <h2 className="text-base font-bold text-[#7F1D1D]">
                {isHi ? "मीडिया अपलोड करें" : "Upload Gallery Media"}
              </h2>
              <div className="grid grid-cols-2 gap-2">
                <select value={gCat} onChange={(e) => setGCat(e.target.value)} className="rounded-lg border border-stone-300 bg-white px-3 py-2">
                  {store.galleryCategories.map((c) => (
                    <option key={c.slug} value={c.slug}>{isHi ? c.nameHi : c.nameEn}</option>
                  ))}
                </select>
                <select value={gType} onChange={(e) => setGType(e.target.value as typeof gType)} className="rounded-lg border border-stone-300 bg-white px-3 py-2">
                  <option value="IMAGE">IMAGE</option>
                  <option value="VIDEO">VIDEO</option>
                  <option value="YOUTUBE">YOUTUBE</option>
                </select>
              </div>
              <label className="flex cursor-pointer items-center gap-2 rounded-lg border border-dashed border-stone-300 bg-[#FFFBF5] p-3 font-medium text-stone-700">
                <Upload className="h-4 w-4 text-[#C2410C]" />
                <span>{uploading ? "Uploading..." : isHi ? "फ़ाइल चुनें (Image / Video)" : "Choose File"}</span>
                <input type="file" accept="image/*,video/*" className="hidden" onChange={(e) => handleFileUpload(e.target.files?.[0])} />
              </label>
              <input required value={gUrl} onChange={(e) => setGUrl(e.target.value)} placeholder="Media URL / YouTube Embed URL *" className="w-full rounded-lg border border-stone-300 px-3 py-2" />
              <input required value={gCapHi} onChange={(e) => setGCapHi(e.target.value)} placeholder="कैप्शन (हिन्दी) *" className="w-full rounded-lg border border-stone-300 px-3 py-2" />
              <input required value={gCapEn} onChange={(e) => setGCapEn(e.target.value)} placeholder="Caption (English) *" className="w-full rounded-lg border border-stone-300 px-3 py-2" />
              <button type="submit" className="rounded-lg bg-[#C2410C] px-4 py-2 font-semibold text-white">
                {isHi ? "गैलरी में जोड़ें" : "Add to Gallery"}
              </button>
            </form>
            <div className="space-y-3">
              {store.galleryMedia.map((m) => (
                <div key={m.id} className="flex items-center justify-between gap-3 rounded-xl border border-stone-200 bg-white p-3 text-xs">
                  <div>
                    <p className="font-bold text-stone-900">{isHi ? m.captionHi : m.captionEn}</p>
                    <p className="text-stone-500">{m.mediaType} · {m.categorySlug}</p>
                  </div>
                  <button type="button" onClick={() => handleDeleteGallery(m.id)} className="text-red-600">
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Complaints Management */}
        {tab === "complaints" && (
          <div className="mt-6 space-y-3">
            {complaints.length === 0 ? (
              <div className="rounded-xl border border-stone-200 bg-white p-6 text-xs text-stone-500">
                {isHi ? "अभी कोई शिकायत दर्ज नहीं है।" : "No citizen complaints submitted yet."}
              </div>
            ) : (
              complaints.map((c) => (
                <div key={c.id} className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-stone-200 bg-white p-4 text-xs">
                  <div>
                    <p className="font-mono font-bold text-[#7F1D1D]">{c.trackingCode}</p>
                    <p className="font-bold text-stone-900">{c.subject} ({c.villageName})</p>
                    <p className="text-stone-600">{c.description}</p>
                    <p className="mt-1 text-[11px] text-stone-500">
                      {c.citizenName} · {c.citizenPhone}
                    </p>
                  </div>
                  <select
                    value={c.status}
                    onChange={(e) => handleComplaintStatus(c.id, e.target.value as ComplaintRecord["status"])}
                    className="rounded-lg border border-stone-300 bg-white px-3 py-1.5 font-semibold"
                  >
                    <option value="SUBMITTED">SUBMITTED</option>
                    <option value="UNDER_REVIEW">UNDER_REVIEW</option>
                    <option value="IN_PROGRESS">IN_PROGRESS</option>
                    <option value="RESOLVED">RESOLVED</option>
                    <option value="REJECTED">REJECTED</option>
                  </select>
                </div>
              ))
            )}
          </div>
        )}
      </div>
    </div>
  );
}
