export interface DevelopmentWorkItem {
  id: string;
  title: string;
  category: string;
  status: "पूर्ण" | "प्रगति पर" | "प्रस्तावित";
  period: string;
  note: string;
}

export interface MeetingItem {
  id: string;
  title: string;
  date: string;
  agenda: string;
  decision: string;
}

export interface NoticeItem {
  id: string;
  title: string;
  date: string;
  category: "सूचना" | "बैठक" | "योजना" | "स्वास्थ्य";
  detail: string;
}

export interface ComplaintItem {
  id: string;
  name: string;
  village: string;
  category: string;
  message: string;
  date: string;
  status: "लंबित" | "प्रगति पर" | "निस्तारित";
}

export interface PortalDynamicState {
  works: DevelopmentWorkItem[];
  meetings: MeetingItem[];
  notices: NoticeItem[];
  complaints: ComplaintItem[];
}

const STORAGE_KEY = "patna_gp_portal_state_v1";

export const DEFAULT_PORTAL_STATE: PortalDynamicState = {
  works: [
    {
      id: "w-1",
      title: "नाली निर्माण कार्य (Drainage Construction)",
      category: "तरल अपशिष्ट प्रबंधन / नाली",
      status: "पूर्ण",
      period: "MeriPanchayat (8 माह पूर्व)",
      note: "MeriPanchayat Asset Register में दर्ज कार्य।",
    },
    {
      id: "w-2",
      title: "पेयजल पाइपलाइन एवं जल स्रोत (Drinking Water Pipeline)",
      category: "जल स्रोत एवं संरचना",
      status: "पूर्ण",
      period: "MeriPanchayat (11 माह पूर्व)",
      note: "पेयजल आपूर्ति हेतु दर्ज परिसंपत्ति।",
    },
    {
      id: "w-3",
      title: "सीसी सड़क निर्माण कार्य (4 चरण)",
      category: "सड़क, पुलिया एवं संपर्क मार्ग",
      status: "पूर्ण",
      period: "MeriPanchayat (1 वर्ष 2 माह पूर्व)",
      note: "MeriPanchayat पर Road CC श्रेणी में 4 कार्य दर्ज।",
    },
    {
      id: "w-4",
      title: "हैंडपंप एवं जल संरचना कार्य",
      category: "जल स्रोत / हैंडपंप",
      status: "पूर्ण",
      period: "MeriPanchayat (3 वर्ष 2 माह पूर्व)",
      note: "ग्राम में पेयजल सुविधा हेतु हैंडपंप निर्माण।",
    },
  ],
  meetings: [
    {
      id: "m-1",
      title: "ग्राम सभा / पंचायत बैठक — विकास कार्य एवं स्वच्छता समीक्षा",
      date: "आगामी बैठक (तिथि सूचना पोर्टल पर अपडेट की जाएगी)",
      agenda: "पेयजल, नाली सफाई, स्ट्रीट लाइट, एवं सरकारी योजनाओं के पात्र लाभार्थियों की समीक्षा।",
      decision: "MeriPanchayat पर बैठक एवं कार्यवाही विवरण पंचायत सचिव द्वारा अपडेट किया जाता है।",
    },
  ],
  notices: [
    {
      id: "n-1",
      title: "ग्राम सचिवालय (पंचायत भवन) सेवाएं उपलब्ध",
      date: "अद्यतन सूचना",
      category: "सूचना",
      detail:
        "पंचायत भवन पटना में कंप्यूटर, प्रिंटर, स्कैनर एवं इंटरनेट सुविधा उपलब्ध है। ग्राम स्तर की सूचनाओं हेतु पंचायत सचिव कार्यालय से संपर्क करें।",
    },
    {
      id: "n-2",
      title: "जन्म एवं मृत्यु पंजीकरण सूचना",
      date: "सरकारी निर्देश",
      category: "योजना",
      detail:
        "जन्म एवं मृत्यु प्रमाण पत्र के लिए भारत सरकार के आधिकारिक CRS पोर्टल (dc.crsorgi.gov.in) या ग्राम सचिव से संपर्क करें।",
    },
  ],
  complaints: [],
};

export function loadPortalState(): PortalDynamicState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_PORTAL_STATE;
    const parsed = JSON.parse(raw) as Partial<PortalDynamicState>;
    return {
      works: Array.isArray(parsed.works) ? parsed.works : DEFAULT_PORTAL_STATE.works,
      meetings: Array.isArray(parsed.meetings) ? parsed.meetings : DEFAULT_PORTAL_STATE.meetings,
      notices: Array.isArray(parsed.notices) ? parsed.notices : DEFAULT_PORTAL_STATE.notices,
      complaints: Array.isArray(parsed.complaints)
        ? parsed.complaints
        : DEFAULT_PORTAL_STATE.complaints,
    };
  } catch {
    return DEFAULT_PORTAL_STATE;
  }
}

export function savePortalState(state: PortalDynamicState): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage quota errors in private browsing
  }
}
