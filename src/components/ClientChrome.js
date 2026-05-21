'use client';

import { usePathname } from 'next/navigation';
import SideNav from './SideNav';
import RightSidebar from './RightSidebar';

export default function ClientChrome({ children }) {
  const pathname = usePathname();
  const isGame = pathname.startsWith('/play');

  const isSkills = pathname.startsWith('/skills');

  return (
    <div className="valo-app-container">
      {(!isGame && !isSkills) && <SideNav />}

      {!isGame && (
        <div className="settings-wrapper">
          <div className="settings-icon">
            <img src="/settings.png" alt="Settings" />
          </div>
        </div>
      )}

      <main className="content-area">
        {children}
      </main>

      {!isGame && <RightSidebar />}

      {!isGame && (
        <footer className="party-footer">
          <span className="party-label">Party:</span>
          <span className="mic-icon">🎤</span>
        </footer>
      )}
    </div>
  );
}
