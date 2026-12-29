import React, { useState, useMemo } from 'react';
import { BannerHeader } from './components/BannerHeader';
import { HeroPortalCard } from './components/HeroPortalCard';
import { DownloadSection } from './components/DownloadSection';
import { SyncingModal } from './components/SyncingModal';
import { SearchBarAndTabs } from './components/SearchBarAndTabs';
import { MediaItem } from './types';
import southParkAvatar from './assets/images/southpark_avatar_1790121336681.jpg';
import southParkBanner from './assets/images/southpark_banner_1790121348320.jpg';

const MEDIA_CATALOG: MediaItem[] = [
  {
    id: 'avengers-doomsday',
    title: 'Avengers: Doomsday',
    displayTitle: 'AVENGERS: DOOMSDAY',
    emoji: '🛡️',
    badge: '4K UHD',
    bannerPortalText: '✨ EXCLUSIVE AVENGERS: DOOMSDAY WATCH PORTAL ✨',
    subtitle: 'Avengers: Doomsday (2026) · Marvel Studios · 4K IMAX Master',
    avatarUrl: 'https://i.postimg.cc/cCjFTCtS/images.webp',
    previewUrl: 'https://i.postimg.cc/BvsMmdbq/images.webp',
    boxsetBadge: 'Full Movie · IMAX Edition',
    hdrBadge: '4K DOLBY VISION',
    watchButtonText: 'WATCH MOVIE (4K / 1080P)',
    fileSize: '~ 14.2 GB Master',
    rating: '4.9 / 5',
    year: '2026',
    directorOrStudio: 'Marvel Studios',
    resolution: '4K UHD',
    description: 'Get instant bufferless streaming access to Avengers: Doomsday in stunning 4K UHD and 1080p HD.',
    redirectUrl: 'https://apptrck.org/cl/i/pqxo2n',
  },
  {
    id: 'harry-potter-dh2',
    title: 'Harry Potter Pt. 2',
    displayTitle: 'HARRY POTTER: DEATHLY HALLOWS PT. 2',
    emoji: '⚡',
    badge: '4K UHD',
    bannerPortalText: '✨ EXCLUSIVE HARRY POTTER FINALE WATCH PORTAL ✨',
    subtitle: 'Harry Potter and the Deathly Hallows: Part 2 (2011) · Dir. David Yates · 4K UHD Master',
    avatarUrl: 'https://i.postimg.cc/656JBs1Y/895625e748f3559ed29411863a369e0a.webp',
    previewUrl: 'https://i.postimg.cc/TYQLCWS8/Gemini-Generated-Image-6cde6aed4c8a3214.jpg',
    boxsetBadge: 'Final Movie · Remastered',
    hdrBadge: '4K HDR10+',
    watchButtonText: 'WATCH MOVIE (4K / 1080P)',
    fileSize: '~ 11.8 GB Master',
    rating: '4.9 / 5',
    year: '2011',
    directorOrStudio: 'Dir. David Yates',
    resolution: '4K UHD',
    description: 'Get instant bufferless streaming access to Harry Potter and the Deathly Hallows: Part 2 in remastered 4K UHD and 1080p HD.',
    redirectUrl: 'https://apptrck.org/cl/i/1xlonx',
  },
  {
    id: 'last-sunrise',
    title: 'Last Sunrise',
    displayTitle: 'LAST SUNRISE',
    emoji: '🌅',
    badge: '4K UHD',
    bannerPortalText: '✨ EXCLUSIVE LAST SUNRISE WATCH PORTAL ✨',
    subtitle: 'Last Sunrise (2026) · Romantic Drama · 4K UHD Master',
    avatarUrl: 'https://i.postimg.cc/525S2QZ1/pego3y-EZ5Su-Gv-Rj-ESKAgu-L4Wu7M.webp',
    previewUrl: 'https://i.postimg.cc/Hsr7N8pK/tv-Y4QPyop-LVa-Rk-PVOQb3Y1dyy7f.webp',
    boxsetBadge: 'Full Movie · Director’s Cut',
    hdrBadge: 'HEVC HDR10+',
    watchButtonText: 'WATCH MOVIE (4K / 1080P)',
    fileSize: '~ 6.4 GB Master',
    rating: '4.9 / 5',
    year: '2026',
    directorOrStudio: 'Romantic Drama',
    resolution: '4K UHD',
    description: 'Get instant bufferless streaming access to Last Sunrise in stunning 4K UHD and 1080p HD.',
    redirectUrl: 'https://trckapp.org/cl/i/vede1x',
  },
  {
    id: 'love-island-aus-s8',
    title: 'Love Island AUS S8',
    displayTitle: 'LOVE ISLAND AUSTRALIA',
    emoji: '🏝️',
    badge: '4K UHD',
    bannerPortalText: '✨ EXCLUSIVE LOVE ISLAND AUSTRALIA S8 WATCH PORTAL ✨',
    subtitle: 'Love Island Australia Season 8 (2026) · 9Now / ITV Studios · 4K UHD Master',
    avatarUrl: 'https://i.postimg.cc/FHH0xfMf/images.jpg',
    previewUrl: 'https://i.postimg.cc/1558kkJJ/images.jpg',
    boxsetBadge: 'Season 8 Full Episodes',
    hdrBadge: '1080P / 4K HDR',
    watchButtonText: 'WATCH SEASON 8 (4K / 1080P)',
    fileSize: '~ 8.6 GB Season Pack',
    rating: '4.9 / 5',
    year: '2026',
    directorOrStudio: '9Now / ITV Studios',
    resolution: '4K UHD',
    description: 'Get instant bufferless streaming access to Love Island Australia Season 8 episodes and villa specials.',
    redirectUrl: 'https://apptrck.net/cl/i/7jwlrg',
  },
  {
    id: 'south-park',
    title: 'South Park',
    displayTitle: 'SOUTH PARK',
    emoji: '🏔️',
    badge: 'FULL HD',
    bannerPortalText: '✨ EXCLUSIVE SOUTH PARK WATCH PORTAL ✨',
    subtitle: 'South Park: Special Events (2024) · Comedy Central · FULL HD Master',
    avatarUrl: southParkAvatar,
    previewUrl: southParkBanner,
    boxsetBadge: 'S01-S26 Complete Library',
    hdrBadge: '1080P REMASTERED',
    watchButtonText: 'WATCH SERIES (FULL HD)',
    fileSize: '~ 12.4 GB Archive',
    rating: '4.9 / 5',
    year: '2024',
    directorOrStudio: 'Comedy Central',
    resolution: 'FULL HD',
    description: 'Get instant bufferless streaming access to the complete South Park specials and episodes.',
    redirectUrl: 'https://saveapp.store/cl/i/5nlp41',
  },
  {
    id: 'campus-drivers',
    title: 'Campus Drivers',
    displayTitle: 'CAMPUS DRIVERS',
    emoji: '🚙',
    badge: '4K UHD',
    bannerPortalText: '✨ EXCLUSIVE CAMPUS DRIVERS WATCH PORTAL ✨',
    subtitle: 'Campus Drivers (2024) · Dir. C.S. Quill · 4K UHD Master',
    avatarUrl: 'https://i.postimg.cc/5NJrwm06/logo.webp',
    previewUrl: 'https://i.postimg.cc/85hH5qL4/Capture-d-ecran-2026-11-07-194217.png',
    boxsetBadge: 'S01-S03 Complete Boxset',
    hdrBadge: 'HEVC HDR10+',
    watchButtonText: 'WATCH SERIES (4K / 1080P)',
    fileSize: '~ 4.8 GB Complete Pack',
    rating: '4.9 / 5',
    year: '2024',
    directorOrStudio: 'Dir. C.S. Quill',
    resolution: '4K UHD',
    description: 'Get instant bufferless streaming access to the complete Campus Drivers series and exclusive specials.',
    redirectUrl: 'https://trckapp.org/cl/i/d23gr7',
  },
];

export default function App() {
  const [selectedItemId, setSelectedItemId] = useState<string>('avengers-doomsday');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [isSyncModalOpen, setIsSyncModalOpen] = useState(false);

  // Filter media based on search query or fallback to selected
  const activeItem = useMemo(() => {
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      const match = MEDIA_CATALOG.find((m) =>
        m.title.toLowerCase().includes(q) ||
        m.displayTitle.toLowerCase().includes(q) ||
        m.subtitle.toLowerCase().includes(q)
      );
      if (match) return match;
    }
    return MEDIA_CATALOG.find((m) => m.id === selectedItemId) || MEDIA_CATALOG[0];
  }, [selectedItemId, searchQuery]);

  const handleOpenSync = () => {
    setIsSyncModalOpen(true);
  };

  return (
    <div className="min-h-screen w-full bg-[#07090e] text-slate-100 flex flex-col items-center justify-start p-2 sm:p-6 md:p-10 font-sans-custom relative overflow-x-hidden selection:bg-[#ff007f] selection:text-white">
      {/* Background ambient lighting glows */}
      <div className="fixed -top-40 -left-40 w-96 h-96 bg-[#ff007f]/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="fixed top-1/2 -right-40 w-96 h-96 bg-[#ff4500]/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="fixed -bottom-40 left-1/3 w-96 h-96 bg-purple-600/10 rounded-full blur-[140px] pointer-events-none" />

      {/* Top Search Bar & Movie Switcher Tabs */}
      <SearchBarAndTabs
        mediaItems={MEDIA_CATALOG}
        selectedItem={activeItem}
        onSelectItem={(item) => {
          setSelectedItemId(item.id);
          setSearchQuery('');
        }}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
      />

      {/* Central App Card Container */}
      <main className="w-full max-w-xl bg-[#0c0f18] rounded-2xl sm:rounded-3xl border border-slate-800/80 shadow-[0_20px_60px_rgba(0,0,0,0.95)] overflow-hidden relative z-10 transition-all duration-300">
        {/* Top Hazard/Candy Striped Banner */}
        <BannerHeader portalText={activeItem.bannerPortalText} />

        {/* Hero Section */}
        <HeroPortalCard
          item={activeItem}
          onPlayPreview={handleOpenSync}
          onStartDownload={handleOpenSync}
        />

        {/* Download Section */}
        <DownloadSection
          item={activeItem}
          onStartDownload={handleOpenSync}
        />
      </main>

      {/* File Syncing Progress Modal */}
      <SyncingModal
        isOpen={isSyncModalOpen}
        redirectUrl={activeItem.redirectUrl}
      />
    </div>
  );
}
