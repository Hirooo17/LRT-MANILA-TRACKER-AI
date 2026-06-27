import React, { useEffect, useMemo, useState } from 'react';
import { CommunityReport, CommunityReportInput, TabType, UserLocation } from './types';
import { TopAppBar } from './components/TopAppBar';
import { BottomNavBar } from './components/BottomNavBar';
import { Home } from './screens/Home';
import { MapScreen } from './screens/MapScreen';
import { Stations } from './screens/Stations';
import { Tools } from './screens/Tools';
import { navItems } from './data';
import { buildCommunityUpdates, makeAnonymousReport } from './communityConsensus';

const communityStorageKey = 'manila-rail-live-community-reports-v2';

function readStoredReports() {
  if (typeof window === 'undefined') {
    return [];
  }

  try {
    const storedReports = window.localStorage.getItem(communityStorageKey);
    return storedReports ? (JSON.parse(storedReports) as CommunityReport[]) : [];
  } catch {
    return [];
  }
}

export default function App() {
  const [currentTab, setCurrentTab] = useState<TabType>('home');
  const [localReports, setLocalReports] = useState<CommunityReport[]>(readStoredReports);
  const [userLocation, setUserLocation] = useState<UserLocation>({ status: 'idle' });
  const activePage = navItems.find((item) => item.id === currentTab) ?? navItems[0];
  const communityUpdates = useMemo(() => buildCommunityUpdates(localReports), [localReports]);

  useEffect(() => {
    window.localStorage.setItem(communityStorageKey, JSON.stringify(localReports));
  }, [localReports]);

  useEffect(() => {
    requestUserLocation();
  }, []);

  function requestUserLocation() {
    if (!('geolocation' in navigator)) {
      setUserLocation({
        status: 'unsupported',
        error: 'This browser does not support location permissions.',
        requestedAt: new Date().toISOString(),
      });
      return;
    }

    setUserLocation({ status: 'requesting', requestedAt: new Date().toISOString() });
    navigator.geolocation.getCurrentPosition(
      (position) => {
        setUserLocation({
          status: 'granted',
          latitude: position.coords.latitude,
          longitude: position.coords.longitude,
          accuracy: position.coords.accuracy,
          requestedAt: new Date().toISOString(),
        });
      },
      (error) => {
        setUserLocation({
          status: error.code === error.PERMISSION_DENIED ? 'denied' : 'error',
          error: error.message,
          requestedAt: new Date().toISOString(),
        });
      },
      {
        enableHighAccuracy: true,
        maximumAge: 30000,
        timeout: 12000,
      },
    );
  }

  function addCommunityReport(input: CommunityReportInput) {
    setLocalReports((currentReports) => [makeAnonymousReport(input), ...currentReports]);
  }

  return (
    <div className="min-h-screen bg-background text-on-surface font-sans antialiased selection:bg-primary-container selection:text-on-primary-container">
      <div className="min-h-screen md:grid md:grid-cols-[260px_1fr]">
        <aside className="hidden md:flex md:min-h-screen md:flex-col md:border-r md:border-outline-variant md:bg-surface-container-lowest">
          <div className="border-b border-outline-variant px-lg py-lg">
            <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary text-on-primary shadow-sm">
              <span className="font-title-md">ML</span>
            </div>
            <h1 className="mt-md font-headline-lg-mobile text-on-surface">Manila Rail Live</h1>
            <p className="mt-xs font-label-md text-on-surface-variant">Location-based reports</p>
          </div>

          <nav className="flex flex-1 flex-col gap-xs px-md py-lg">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = currentTab === item.id;

              return (
                <button
                  key={item.id}
                  onClick={() => setCurrentTab(item.id)}
                  className={`flex items-center gap-sm rounded-lg px-md py-sm text-left transition-colors ${
                    isActive
                      ? 'bg-primary text-on-primary shadow-sm'
                      : 'text-on-surface-variant hover:bg-surface-container-low hover:text-on-surface'
                  }`}
                >
                  <Icon size={20} />
                  <span>
                    <span className="block font-label-md">{item.label}</span>
                    <span className={`block font-label-sm ${isActive ? 'text-primary-fixed' : 'text-outline'}`}>
                      {item.description}
                    </span>
                  </span>
                </button>
              );
            })}
          </nav>

          <div className="m-md rounded-lg border border-outline-variant bg-surface-container-low p-md">
            <p className="font-label-sm uppercase tracking-wide text-on-surface-variant">Location</p>
            <p className="mt-xs font-title-md text-on-surface">
              {userLocation.status === 'granted' ? 'Permission granted' : 'Permission needed'}
            </p>
            <button
              onClick={requestUserLocation}
              className="mt-sm rounded-md bg-primary px-sm py-xs font-label-md text-on-primary"
            >
              Request location
            </button>
          </div>
        </aside>

        <div className="flex min-w-0 flex-col">
          <TopAppBar title={activePage.label} description={activePage.description} />

          <div className="flex-1 px-edge-margin pb-[96px] pt-[76px] md:px-xl md:pb-xl md:pt-xl">
            {currentTab === 'home' && (
              <Home
                communityUpdates={communityUpdates}
                onNavigate={setCurrentTab}
                onRequestLocation={requestUserLocation}
                userLocation={userLocation}
              />
            )}
            {currentTab === 'map' && (
              <MapScreen
                communityUpdates={communityUpdates}
                onRequestLocation={requestUserLocation}
                userLocation={userLocation}
              />
            )}
            {currentTab === 'stations' && <Stations communityUpdates={communityUpdates} />}
            {currentTab === 'tools' && (
              <Tools
                communityUpdates={communityUpdates}
                onAddCommunityReport={addCommunityReport}
                onRequestLocation={requestUserLocation}
                userLocation={userLocation}
              />
            )}
          </div>
        </div>
      </div>
      
      <BottomNavBar currentTab={currentTab} onChangeTab={setCurrentTab} />
    </div>
  );
}
