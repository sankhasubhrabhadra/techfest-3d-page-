import React from 'react';
import { ExperienceProvider } from './context/ExperienceContext';
import { TechfestCanvas } from './components/canvas/TechfestCanvas';
import { FuturisticHUD } from './components/ui/FuturisticHUD';
import { TopNav } from './components/ui/TopNav';
import { ScrollProgressTrack } from './components/ui/ScrollProgressTrack';
import { EntryOverlay } from './components/ui/EntryOverlay';
import { WorldInspectorPanel } from './components/ui/WorldInspectorPanel';
import { EventDetailsModal } from './components/ui/EventDetailsModal';
import { CommandPalette } from './components/ui/CommandPalette';
import { PassClaimModal } from './components/ui/PassClaimModal';
import { RevealOverlay } from './components/ui/RevealOverlay';
import { CustomCursor } from './components/ui/CustomCursor';

const TechfestApp: React.FC = () => {
  return (
    <main className="relative w-screen h-screen overflow-hidden bg-[#030712] text-slate-100 select-none">
      {/* 3D WebGL Canvas Layer */}
      <TechfestCanvas />

      {/* Cyberpunk Scanline Texture Overlay */}
      <div className="scanlines fixed inset-0 z-10 pointer-events-none opacity-25" />

      {/* Interactive Cyber Cursor */}
      <CustomCursor />

      {/* 2D Sci-Fi HUD Layer */}
      <FuturisticHUD />

      {/* Sleek Floating Top Navigation */}
      <TopNav />

      {/* Vertical Sector Rail on Right Edge */}
      <ScrollProgressTrack />

      {/* Scene 01 Entry Monolith Overlay */}
      <EntryOverlay />

      {/* Scene 04 Interactive World Inspector Drawer */}
      <WorldInspectorPanel />

      {/* Scene 05 Rich Event Details Modal */}
      <EventDetailsModal />

      {/* Ctrl + K Command Palette */}
      <CommandPalette />

      {/* VIP Holographic Pass Claim Modal */}
      <PassClaimModal />

      {/* Scene 09 Cosmic Final Reveal Overlay */}
      <RevealOverlay />
    </main>
  );
};

export default function App() {
  return (
    <ExperienceProvider>
      <TechfestApp />
    </ExperienceProvider>
  );
}
