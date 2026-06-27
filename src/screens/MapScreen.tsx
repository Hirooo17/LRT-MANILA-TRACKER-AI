import React from 'react';
import { LocateFixed, MapPin, ShieldCheck } from 'lucide-react';
import { consensusThreshold } from '../data';
import { CommunityUpdate, UserLocation } from '../types';

export function MapScreen({
  communityUpdates,
  onRequestLocation,
  userLocation,
}: {
  communityUpdates: CommunityUpdate[];
  onRequestLocation: () => void;
  userLocation: UserLocation;
}) {
  const verifiedUpdates = communityUpdates.filter((update) => update.verified);

  return (
    <main className="mx-auto grid w-full max-w-7xl gap-lg xl:grid-cols-[1fr_360px]">
      <section className="relative min-h-[620px] overflow-hidden rounded-lg border border-outline-variant bg-[#eef3f7] shadow-sm">
        <div className="absolute inset-0 opacity-70 [background-image:linear-gradient(#d9e2ea_1px,transparent_1px),linear-gradient(90deg,#d9e2ea_1px,transparent_1px)] [background-size:42px_42px]"></div>

        {userLocation.status === 'granted' ? (
          <div className="absolute left-1/2 top-1/2 z-10 -translate-x-1/2 -translate-y-1/2 text-center">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full border-4 border-surface-container-lowest bg-primary text-on-primary shadow-md">
              <MapPin size={24} />
            </div>
            <div className="mt-sm rounded-lg border border-outline-variant bg-surface-container-lowest px-md py-sm shadow-sm">
              <p className="font-label-md text-on-surface">Your browser location</p>
              <p className="font-label-sm text-on-surface-variant">
                {userLocation.latitude?.toFixed(5)}, {userLocation.longitude?.toFixed(5)}
              </p>
            </div>
          </div>
        ) : (
          <div className="absolute inset-0 z-10 flex items-center justify-center p-lg">
            <div className="max-w-md rounded-lg border border-outline-variant bg-surface-container-lowest p-lg text-center shadow-sm">
              <LocateFixed size={32} className="mx-auto text-primary" />
              <h2 className="mt-md font-title-md text-on-surface">Location permission needed</h2>
              <p className="mt-xs font-body-md text-on-surface-variant">
                Allow location access to place your real position on the map.
              </p>
              <button
                onClick={onRequestLocation}
                className="mt-md rounded-lg bg-primary px-md py-sm font-label-md text-on-primary"
              >
                Request location
              </button>
            </div>
          </div>
        )}
      </section>

      <aside className="flex flex-col gap-lg">
        <section className="rounded-lg border border-outline-variant bg-surface-container-lowest p-lg shadow-sm">
          <p className="font-label-sm uppercase tracking-wide text-on-surface-variant">Location status</p>
          <h2 className="mt-xs font-title-md text-on-surface">{locationTitle(userLocation)}</h2>
          <p className="mt-sm font-body-md text-on-surface-variant">{locationCopy(userLocation)}</p>
          <button
            onClick={onRequestLocation}
            className="mt-md flex h-10 items-center gap-sm rounded-lg border border-outline-variant px-sm text-primary hover:bg-primary-fixed"
          >
            <LocateFixed size={18} />
            <span className="font-label-md">Ask again</span>
          </button>
        </section>

        <section className="rounded-lg border border-outline-variant bg-surface-container-lowest p-lg shadow-sm">
          <div className="flex items-center gap-sm">
            <ShieldCheck size={20} className="text-primary" />
            <h2 className="font-title-md text-on-surface">Verified nearby reports</h2>
          </div>
          <div className="mt-md grid gap-sm">
            {verifiedUpdates.length > 0 ? (
              verifiedUpdates.map((update) => (
                <div key={update.key} className="rounded-lg bg-primary-fixed p-sm">
                  <p className="font-label-md text-on-surface">{update.locationLabel}</p>
                  <p className="font-label-sm text-on-surface-variant">
                    {update.label}: {update.value} ({update.count}/{consensusThreshold})
                  </p>
                </div>
              ))
            ) : (
              <p className="rounded-lg border border-dashed border-outline-variant bg-surface p-md font-label-sm text-on-surface-variant">
                No verified reports yet. Community updates appear here only after consensus.
              </p>
            )}
          </div>
        </section>
      </aside>
    </main>
  );
}

function locationTitle(location: UserLocation) {
  if (location.status === 'granted') return 'Permission granted';
  if (location.status === 'requesting') return 'Requesting permission';
  if (location.status === 'denied') return 'Permission denied';
  if (location.status === 'unsupported') return 'Unsupported browser';
  if (location.status === 'error') return 'Location error';
  return 'Not requested yet';
}

function locationCopy(location: UserLocation) {
  if (location.status === 'granted') {
    return `Accuracy is about ${Math.round(location.accuracy ?? 0)} meters.`;
  }

  return location.error ?? 'The browser will ask for location permission when you continue.';
}
