import {
  ArrowLeft,
  BellPlus,
  CalendarPlus,
  Hammer,
  Inbox,
  RotateCcw,
  Shield,
  Trash2,
} from "lucide-react";
import { useState, type FormEvent } from "react";
import { OFFICIAL_PORTAL_INFO } from "@/data/patnaData";
import type {
  ComplaintItem,
  DevelopmentWorkItem,
  MeetingItem,
  NoticeItem,
  PortalDynamicState,
} from "@/data/portalStore";

interface AdminDashboardProps {
  portalState: PortalDynamicState;
  onUpdateState: (next: PortalDynamicState) => void;
  onResetState: () => void;
  onBackToPortal: () => void;
}

export function AdminDashboard({
  portalState,
  onUpdateState,
  onResetState,
  onBackToPortal,
}: AdminDashboardProps) {
  const [noticeTitle, setNoticeTitle] = useState("");
  const [noticeCategory, setNoticeCategory] = useState<NoticeItem["category"]>("सूचना");
  const [noticeDetail, setNoticeDetail] = useState("");

  const [meetingTitle, setMeetingTitle] = useState("");
  const [meetingDate, setMeetingDate] = useState("");
  const [meetingAgenda, setMeetingAgenda] = useState("");
  const [meetingDecision, setMeetingDecision] = useState("");

  const [workTitle, setWorkTitle] = useState("");
  const [workCategory, setWorkCategory] = useState("सड़क / नाली निर्माण");
  const [workStatus, setWorkStatus] = useState<DevelopmentWorkItem["status"]>("प्रगति पर");
  const [workNote, setWorkNote] = useState("");

  const handleAddNotice = (e: FormEvent) => {
    e.preventDefault();
    if (!noticeTitle.trim() || !noticeDetail.trim()) return;
    const item: NoticeItem = {
      id: `n-${Date.now()}`,
      title: noticeTitle.trim(),
      date: new Date().toLocaleDateString("hi-IN"),
      category: noticeCategory,
      detail: noticeDetail.trim(),
    };
    onUpdateState({ ...portalState, notices: [item, ...portalState.notices] });
    setNoticeTitle("");
    setNoticeDetail("");
  };

  const handleAddMeeting = (e: FormEvent) => {
    e.preventDefault();
    if (!meetingTitle.trim() || !meetingAgenda.trim()) return;
    const item: MeetingItem = {
      id: `m-${Date.now()}`,
      title: meetingTitle.trim(),
      date: meetingDate.trim() || new Date().toLocaleDateString("hi-IN"),
      agenda: meetingAgenda.trim(),
      decision: meetingDecision.trim() || "कार्यवाही प्रक्रियाधीन।",
    };
    onUpdateState({ ...portalState, meetings: [item, ...portalState.meetings] });
    setMeetingTitle("");
    setMeetingDate("");
    setMeetingAgenda("");
    setMeetingDecision("");
  };

  const handleAddWork = (e: FormEvent) => {
    e.preventDefault();
    if (!workTitle.trim()) return;
    const item: DevelopmentWorkItem = {
      id: `w-${Date.now()}`,
      title: workTitle.trim(),
      category: workCategory,
      status: workStatus,
      period: new Date().toLocaleDateString("hi-IN"),
      note: workNote.trim() || "ग्राम पंचायत विकास कार्य।",
    };
    onUpdateState({ ...portalState, works: [item, ...portalState.works] });
    setWorkTitle("");
    setWorkNote("");
  };

  const handleComplaintStatus = (id: string, status: ComplaintItem["status"]) => {
    onUpdateState({
      ...portalState,
      complaints: portalState.complaints.map((c) => (c.id === id ? { ...c, status } : c)),
    });
  };

  return (
    <main className="min-h-screen bg-stone-50 py-10 sm:py-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-stone-200 pb-6">
          <div>
            <div className="inline-flex items-center gap-1.5 rounded-full border border-amber-300 bg-amber-50 px-3 py-1 text-[11px] font-semibold text-[#74570c]">
              <Shield className="h-3.5 w-3.5" />
              वेबसाइट प्रबंधन डैशबोर्ड · Admin Panel (No-Code)
            </div>
            <h1
              className="mt-2 text-3xl font-normal text-stone-900 sm:text-4xl"
              style={{ fontFamily: '"Instrument Serif", Georgia, serif' }}
            >
              {OFFICIAL_PORTAL_INFO.hindiTitle} — प्रबंधन
            </h1>
            <p className="mt-1 text-xs text-stone-600">
              बिना कोडिंग के नोटिस, पंचायत बैठक, विकास कार्य और शिकायतों का स्टेटस अपडेट करें (ब्राउज़र में सुरक्षित)।
            </p>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onResetState}
              className="inline-flex items-center gap-1.5 rounded-lg border border-stone-300 bg-white px-3.5 py-2 text-xs font-semibold text-stone-700 hover:bg-stone-100"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              रीसेट डेटा
            </button>
            <button
              type="button"
              onClick={onBackToPortal}
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#74570c] px-4 py-2 text-xs font-semibold text-white hover:bg-[#5c4509]"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              पोर्टल पर वापस जाएं
            </button>
          </div>
        </div>

        {/* Forms Grid */}
        <div className="mt-8 grid gap-6 lg:grid-cols-3">
          {/* Publish Notice */}
          <div className="rounded-2xl border border-stone-200 bg-white p-6 shadow-xs">
            <div className="flex items-center gap-2 text-[#74570c]">
              <BellPlus className="h-5 w-5" />
              <h2 className="text-base font-bold text-stone-900">नया नोटिस प्रकाशित करें</h2>
            </div>
            <form onSubmit={handleAddNotice} className="mt-4 space-y-3 text-xs">
              <input
                type="text"
                required
                value={noticeTitle}
                onChange={(e) => setNoticeTitle(e.target.value)}
                placeholder="नोटिस शीर्षक *"
                className="w-full rounded-lg border border-stone-300 px-3 py-2 focus:border-[#74570c] focus:outline-none"
              />
              <select
                value={noticeCategory}
                onChange={(e) => setNoticeCategory(e.target.value as NoticeItem["category"])}
                className="w-full rounded-lg border border-stone-300 bg-white px-3 py-2"
              >
                <option value="सूचना">सूचना</option>
                <option value="बैठक">बैठक</option>
                <option value="योजना">योजना</option>
                <option value="स्वास्थ्य">स्वास्थ्य</option>
              </select>
              <textarea
                rows={3}
                required
                value={noticeDetail}
                onChange={(e) => setNoticeDetail(e.target.value)}
                placeholder="नोटिस का पूरा विवरण *"
                className="w-full rounded-lg border border-stone-300 px-3 py-2 focus:border-[#74570c] focus:outline-none"
              />
              <button
                type="submit"
                className="w-full rounded-lg bg-[#74570c] py-2 font-semibold text-white hover:bg-[#5c4509]"
              >
                नोटिस जोड़ें
              </button>
            </form>
          </div>

          {/* Publish Meeting */}
          <div className="rounded-2xl border border-stone-200 bg-white p-6 shadow-xs">
            <div className="flex items-center gap-2 text-[#74570c]">
              <CalendarPlus className="h-5 w-5" />
              <h2 className="text-base font-bold text-stone-900">नई पंचायत बैठक जोड़ें</h2>
            </div>
            <form onSubmit={handleAddMeeting} className="mt-4 space-y-3 text-xs">
              <input
                type="text"
                required
                value={meetingTitle}
                onChange={(e) => setMeetingTitle(e.target.value)}
                placeholder="बैठक का विषय *"
                className="w-full rounded-lg border border-stone-300 px-3 py-2 focus:border-[#74570c] focus:outline-none"
              />
              <input
                type="text"
                value={meetingDate}
                onChange={(e) => setMeetingDate(e.target.value)}
                placeholder="तिथि (उदा. 20 दिसम्बर 2026)"
                className="w-full rounded-lg border border-stone-300 px-3 py-2 focus:border-[#74570c] focus:outline-none"
              />
              <input
                type="text"
                required
                value={meetingAgenda}
                onChange={(e) => setMeetingAgenda(e.target.value)}
                placeholder="मुख्य एजेंडा *"
                className="w-full rounded-lg border border-stone-300 px-3 py-2 focus:border-[#74570c] focus:outline-none"
              />
              <input
                type="text"
                value={meetingDecision}
                onChange={(e) => setMeetingDecision(e.target.value)}
                placeholder="निर्णय / कार्यवाही विवरण"
                className="w-full rounded-lg border border-stone-300 px-3 py-2 focus:border-[#74570c] focus:outline-none"
              />
              <button
                type="submit"
                className="w-full rounded-lg bg-[#74570c] py-2 font-semibold text-white hover:bg-[#5c4509]"
              >
                बैठक प्रकाशित करें
              </button>
            </form>
          </div>

          {/* Add Development Work */}
          <div className="rounded-2xl border border-stone-200 bg-white p-6 shadow-xs">
            <div className="flex items-center gap-2 text-[#74570c]">
              <Hammer className="h-5 w-5" />
              <h2 className="text-base font-bold text-stone-900">नया विकास कार्य जोड़ें</h2>
            </div>
            <form onSubmit={handleAddWork} className="mt-4 space-y-3 text-xs">
              <input
                type="text"
                required
                value={workTitle}
                onChange={(e) => setWorkTitle(e.target.value)}
                placeholder="कार्य का नाम *"
                className="w-full rounded-lg border border-stone-300 px-3 py-2 focus:border-[#74570c] focus:outline-none"
              />
              <input
                type="text"
                value={workCategory}
                onChange={(e) => setWorkCategory(e.target.value)}
                placeholder="श्रेणी (सड़क, नाली, पेयजल)"
                className="w-full rounded-lg border border-stone-300 px-3 py-2 focus:border-[#74570c] focus:outline-none"
              />
              <select
                value={workStatus}
                onChange={(e) => setWorkStatus(e.target.value as DevelopmentWorkItem["status"])}
                className="w-full rounded-lg border border-stone-300 bg-white px-3 py-2"
              >
                <option value="प्रस्तावित">प्रस्तावित</option>
                <option value="प्रगति पर">प्रगति पर</option>
                <option value="पूर्ण">पूर्ण</option>
              </select>
              <input
                type="text"
                value={workNote}
                onChange={(e) => setWorkNote(e.target.value)}
                placeholder="संक्षिप्त विवरण"
                className="w-full rounded-lg border border-stone-300 px-3 py-2 focus:border-[#74570c] focus:outline-none"
              />
              <button
                type="submit"
                className="w-full rounded-lg bg-[#74570c] py-2 font-semibold text-white hover:bg-[#5c4509]"
              >
                विकास कार्य जोड़ें
              </button>
            </form>
          </div>
        </div>

        {/* Complaints & Suggestions Management */}
        <div className="mt-8 rounded-2xl border border-stone-200 bg-white p-6 shadow-xs">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 text-[#74570c]">
              <Inbox className="h-5 w-5" />
              <h2 className="text-base font-bold text-stone-900">
                शिकायतें एवं सुझाव ({portalState.complaints.length})
              </h2>
            </div>
            <span className="text-xs text-stone-500">
              नागरिकों द्वारा दर्ज शिकायतों की स्थिति अपडेट करें
            </span>
          </div>

          {portalState.complaints.length === 0 ? (
            <p className="mt-4 rounded-xl border border-stone-200 bg-stone-50 p-4 text-xs text-stone-500">
              अभी कोई शिकायत या सुझाव दर्ज नहीं है। मुख्य पोर्टल के &ldquo;संपर्क एवं शिकायत&rdquo;
              सेक्शन से दर्ज करने पर यहां दिखाई देगा।
            </p>
          ) : (
            <div className="mt-4 space-y-3">
              {portalState.complaints.map((c) => (
                <div
                  key={c.id}
                  className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-stone-200 bg-stone-50 p-4 text-xs"
                >
                  <div>
                    <p className="font-bold text-stone-900">
                      {c.id} · {c.name} ({c.village})
                    </p>
                    <p className="mt-0.5 text-[11px] font-medium text-[#74570c]">
                      {c.category} · {c.date}
                    </p>
                    <p className="mt-1 text-stone-700">{c.message}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <select
                      value={c.status}
                      onChange={(e) =>
                        handleComplaintStatus(c.id, e.target.value as ComplaintItem["status"])
                      }
                      className="rounded-lg border border-stone-300 bg-white px-2.5 py-1.5 text-xs font-semibold text-stone-800"
                    >
                      <option value="लंबित">लंबित</option>
                      <option value="प्रगति पर">प्रगति पर</option>
                      <option value="निस्तारित">निस्तारित</option>
                    </select>
                    <button
                      type="button"
                      onClick={() =>
                        onUpdateState({
                          ...portalState,
                          complaints: portalState.complaints.filter((item) => item.id !== c.id),
                        })
                      }
                      aria-label="Delete complaint"
                      className="rounded-lg border border-stone-200 bg-white p-1.5 text-stone-500 hover:bg-red-50 hover:text-red-600"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
