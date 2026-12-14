import { useState } from "react";
import { StoneHouseScrollHero } from "@/components/ui/stone-house-scroll-hero";
import { Navbar, type PageView } from "@/components/Navbar";
import { PortalHeroAndTicker } from "@/components/PortalHeroAndTicker";
import { VillageAtAGlance } from "@/components/VillageAtAGlance";
import { UpdatesAndHelplines } from "@/components/UpdatesAndHelplines";
import { ServicesAndMoments } from "@/components/ServicesAndMoments";
import { PublicUtilityAndFooter } from "@/components/PublicUtilityAndFooter";
import { PanchayatAndPeople } from "@/components/PanchayatAndPeople";
import { PatnaDisambiguation } from "@/components/PatnaDisambiguation";
import { CensusSection } from "@/components/CensusSection";
import { AdminAndVillages } from "@/components/AdminAndVillages";
import { RoadsAndBridge } from "@/components/RoadsAndBridge";
import { MapAnd3DDrive } from "@/components/MapAnd3DDrive";
import { GalleryAndChecklist } from "@/components/GalleryAndChecklist";
import { VillagePortalSections } from "@/components/VillagePortalSections";
import { AdminDashboard } from "@/components/AdminDashboard";
import { MAP_POINTS } from "@/data/patnaData";
import {
  DEFAULT_PORTAL_STATE,
  loadPortalState,
  savePortalState,
  type ComplaintItem,
  type PortalDynamicState,
} from "@/data/portalStore";

const FONTS =
  "https://fonts.googleapis.com/css2?family=Albert+Sans:wght@300;400;500;600;700&family=Instrument+Serif:ital@0;1&display=swap";

export default function App() {
  const [activePage, setActivePage] = useState<PageView>("patna");
  const [searchQuery, setSearchQuery] = useState("");
  const [portalState, setPortalState] = useState<PortalDynamicState>(() => loadPortalState());

  const handleUpdatePortalState = (next: PortalDynamicState) => {
    setPortalState(next);
    savePortalState(next);
  };

  const handleAddComplaint = (item: ComplaintItem) => {
    handleUpdatePortalState({
      ...portalState,
      complaints: [item, ...portalState.complaints],
    });
  };

  const handleSelectPage = (page: PageView, sectionId?: string) => {
    setActivePage(page);
    if (page === "stone" || page === "admin") {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    if (sectionId) {
      setTimeout(() => {
        const el = document.querySelector(sectionId);
        if (el) {
          el.scrollIntoView({ behavior: "smooth", block: "start" });
        } else {
          window.scrollTo({ top: 0, behavior: "smooth" });
        }
      }, 60);
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const searchMatches = searchQuery.trim()
    ? MAP_POINTS.filter(
        (p) =>
          p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          p.area.toLowerCase().includes(searchQuery.toLowerCase()) ||
          p.note.toLowerCase().includes(searchQuery.toLowerCase()),
      )
    : [];

  return (
    <div
      className="min-h-screen w-full bg-white text-stone-900 antialiased"
      style={{ fontFamily: '"Albert Sans", ui-sans-serif, system-ui, sans-serif' }}
    >
      <link rel="stylesheet" href={FONTS} />
      <Navbar
        activePage={activePage}
        onSelectPage={handleSelectPage}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
      />

      {activePage === "stone" ? (
        <StoneHouseScrollHero />
      ) : activePage === "admin" ? (
        <AdminDashboard
          portalState={portalState}
          onUpdateState={handleUpdatePortalState}
          onResetState={() => handleUpdatePortalState(DEFAULT_PORTAL_STATE)}
          onBackToPortal={() => handleSelectPage("patna")}
        />
      ) : (
        <main className="bg-white">
          {searchQuery.trim() && (
            <div className="border-b border-amber-200 bg-amber-50 px-4 py-3 text-xs text-stone-800 sm:px-6 lg:px-8">
              <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2">
                <span>
                  Search results for <strong>&ldquo;{searchQuery}&rdquo;</strong>:{" "}
                  {searchMatches.length > 0
                    ? searchMatches.map((m) => m.name).join(" · ")
                    : "No matching map place found."}
                </span>
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  className="font-semibold text-[#74570c] hover:underline"
                >
                  Clear search
                </button>
              </div>
            </div>
          )}

          <PortalHeroAndTicker />
          <VillageAtAGlance />
          <UpdatesAndHelplines />
          <ServicesAndMoments />
          <PublicUtilityAndFooter />
          <PanchayatAndPeople />
          <VillagePortalSections
            portalState={portalState}
            onAddComplaint={handleAddComplaint}
          />
          <PatnaDisambiguation />
          <CensusSection />
          <AdminAndVillages />
          <RoadsAndBridge />
          <MapAnd3DDrive />
          <GalleryAndChecklist />
        </main>
      )}
    </div>
  );
}
