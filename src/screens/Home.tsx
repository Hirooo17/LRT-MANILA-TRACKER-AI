import React from 'react';
import { AlertTriangle, CheckCircle2, LocateFixed, MapPin, RadioTower, ShieldCheck, Users } from 'lucide-react';
import { consensusThreshold, quickTools } from '../data';
import { CommunityUpdate, TabType, UserLocation } from '../types';

interface HomeProps {
  communityUpdates: CommunityUpdate[];
  onNavigate: (tab: TabType) => void;
  onRequestLocation: () => void;
  userLocation: UserLocation;
}

export function Home({ communityUpdates, onNavigate, onRequestLocation, userLocation }: HomeProps) {
  const verifiedUpdates = communityUpdates.filter((update) => update.verified);
  const pendingUpdates = communityUpdates.filter((update) => !update.verified);

  return (
    <main className="mx-auto flex w-full max-w-7xl flex-col gap-lg">
      <section className="grid gap-lg xl:grid-cols-[1.35fr_0.65fr]">
        <div className="rounded-lg border border-outline-variant bg-surface-container-lowest p-lg shadow-sm">
          <div className="flex flex-col gap-md lg:flex-row lg:items-start lg:justify-between">
            <div>
              <div className="flex w-fit items-center gap-xs rounded-md border border-outline-variant bg-surface-container-low px-sm py-xs text-on-surface-variant">
                <MapPin size={16} />
                <span className="font-label-md">Browser location required</span>
              </div>
              <h2 className="mt-md font-headline-lg text-on-surface">Location-first community reports</h2>
              <p className="mt-xs max-w-2xl font-body-md text-on-surface-variant">
                There is no live rail API connected here. The app now asks for your location and only shows voluntary
                community reports submitted through this browser experience.
              </p>
            </div>

            <button
              onClick={onRequestLocation}
              className="flex h-11 w-fit items-center gap-sm rounded-lg bg-primary px-md text-on-primary transition-colors hover:bg-primary-container"
            >
              <LocateFixed size={18} />
              <span className="font-label-md">Request location</span>
            </button>
          </div>

          <div className="mt-lg grid gap-md sm:grid-cols-2 xl:grid-cols-4">
            <Metric
              label="Location"
              value={locationStatusLabel(userLocation)}
              detail={locationDetail(userLocation)}
              icon={LocateFixed}
            />
            <Metric label="Verified updates" value={String(verifiedUpdates.length)} detail="Passed consensus" icon={RadioTower} />
            <Metric label="Pending reports" value={String(pendingUpdates.length)} detail="Not live yet" icon={Users} />
            <Metric label="Consensus gate" value={`${consensusThreshold}`} detail="Matching reports required" icon={ShieldCheck} />
          </div>
        </div>

        <div className="rounded-lg border border-outline-variant bg-surface-container-lowest p-lg shadow-sm">
          <p className="font-label-sm uppercase tracking-wide text-on-surface-variant">Quick actions</p>
          <h3 className="mt-xs font-title-md text-on-surface">Start from real input</h3>
          <div className="mt-md grid gap-sm">
            {quickTools.map((tool) => {
              const Icon = tool.icon;

              return (
                <button
                  key={tool.label}
                  onClick={() => onNavigate(tool.tab)}
                  className="flex items-center justify-between rounded-lg border border-outline-variant bg-surface-container-low px-md py-sm text-left transition-colors hover:border-primary-fixed-dim hover:bg-primary-fixed"
                >
                  <span className="flex items-center gap-sm">
                    <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-secondary-container text-on-secondary-container">
                      <Icon size={20} />
                    </span>
                    <span className="font-label-md text-on-surface">{tool.label}</span>
                  </span>
                  <span className="font-label-sm text-on-surface-variant">Open</span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <section className="grid gap-lg xl:grid-cols-2">
        <div className="rounded-lg border border-outline-variant bg-surface-container-lowest p-lg shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="font-label-sm uppercase tracking-wide text-on-surface-variant">Live status</p>
              <h3 className="mt-xs font-title-md text-on-surface">Verified community updates</h3>
            </div>
            <CheckCircle2 size={22} className="text-primary" />
          </div>

          <div className="mt-md grid gap-sm">
            {verifiedUpdates.length > 0 ? (
              verifiedUpdates.map((update) => (
                renderReportRow(update, 'verified')
              ))
            ) : (
              <EmptyState
                icon={ShieldCheck}
                title="No live community updates yet"
                body={`Nothing becomes live until ${consensusThreshold} people submit the same location, report type, and status.`}
              />
            )}
          </div>
        </div>

        <div className="rounded-lg border border-outline-variant bg-surface-container-lowest p-lg shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="font-label-sm uppercase tracking-wide text-on-surface-variant">Not live</p>
              <h3 className="mt-xs font-title-md text-on-surface">Pending consensus queue</h3>
            </div>
            <AlertTriangle size={22} className="text-secondary" />
          </div>

          <div className="mt-md grid gap-sm">
            {pendingUpdates.length > 0 ? (
              pendingUpdates.map((update) => renderReportRow(update, 'pending'))
            ) : (
              <EmptyState
                icon={Users}
                title="No voluntary reports submitted"
                body="Once users submit reports, they appear here first and stay pending until they reach consensus."
              />
            )}
          </div>
        </div>
      </section>
    </main>
  );
}

function locationStatusLabel(location: UserLocation) {
  if (location.status === 'granted') return 'Granted';
  if (location.status === 'requesting') return 'Requesting';
  if (location.status === 'denied') return 'Denied';
  if (location.status === 'unsupported') return 'Unsupported';
  if (location.status === 'error') return 'Error';
  return 'Needed';
}

function locationDetail(location: UserLocation) {
  if (location.status === 'granted' && location.latitude != null && location.longitude != null) {
    return `${location.latitude.toFixed(4)}, ${location.longitude.toFixed(4)}`;
  }

  return location.error ?? 'Allow browser permission to continue';
}

function Metric(props: {
  label: string;
  value: string;
  detail: string;
  icon: React.ComponentType<{ size?: number; className?: string }>;
}) {
  const Icon = props.icon;

  return (
    <div className="rounded-lg border border-outline-variant bg-surface p-md">
      <div className="flex items-center justify-between">
        <p className="font-label-sm uppercase tracking-wide text-on-surface-variant">{props.label}</p>
        <Icon size={18} className="text-primary" />
      </div>
      <p className="mt-sm truncate font-headline-lg-mobile text-on-surface">{props.value}</p>
      <p className="mt-xs truncate font-label-sm text-on-surface-variant">{props.detail}</p>
    </div>
  );
}

function renderReportRow(update: CommunityUpdate, tone: 'verified' | 'pending') {
  return (
    <div
      key={update.key}
      className={`rounded-lg border p-md ${
        tone === 'verified'
          ? 'border-primary-fixed-dim bg-primary-fixed'
          : 'border-outline-variant bg-surface'
      }`}
    >
      <div className="flex items-center justify-between gap-md">
        <div className="min-w-0">
          <p className="truncate font-label-md text-on-surface">{update.locationLabel}</p>
          <p className="truncate font-label-sm text-on-surface-variant">
            {update.label}: {update.value}
          </p>
        </div>
        <span className="shrink-0 rounded-md bg-surface-container-lowest px-sm py-xs font-label-sm text-primary">
          {update.count}/{consensusThreshold}
        </span>
      </div>
      {!update.verified && (
        <p className="mt-xs font-label-sm text-on-surface-variant">{update.needed} more matching reports needed.</p>
      )}
    </div>
  );
}

function EmptyState(props: {
  icon: React.ComponentType<{ size?: number; className?: string }>;
  title: string;
  body: string;
}) {
  const Icon = props.icon;

  return (
    <div className="rounded-lg border border-dashed border-outline-variant bg-surface p-lg text-center">
      <Icon size={24} className="mx-auto text-on-surface-variant" />
      <p className="mt-sm font-label-md text-on-surface">{props.title}</p>
      <p className="mt-xs font-label-sm text-on-surface-variant">{props.body}</p>
    </div>
  );
}
