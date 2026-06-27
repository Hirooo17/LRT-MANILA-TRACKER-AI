import React from 'react';
import { AlertTriangle, CheckCircle2, ShieldCheck, Users } from 'lucide-react';
import { consensusThreshold } from '../data';
import { CommunityUpdate } from '../types';

export function Stations({ communityUpdates }: { communityUpdates: CommunityUpdate[] }) {
  const verifiedUpdates = communityUpdates.filter((update) => update.verified);
  const pendingUpdates = communityUpdates.filter((update) => !update.verified);

  return (
    <main className="mx-auto grid w-full max-w-7xl gap-lg xl:grid-cols-2">
      <section className="rounded-lg border border-outline-variant bg-surface-container-lowest p-lg shadow-sm">
        <div className="flex items-center justify-between gap-md">
          <div>
            <p className="font-label-sm uppercase tracking-wide text-on-surface-variant">Live</p>
            <h2 className="mt-xs font-title-md text-on-surface">Verified community reports</h2>
          </div>
          <CheckCircle2 size={24} className="text-primary" />
        </div>

        <div className="mt-md grid gap-sm">
          {verifiedUpdates.length > 0 ? (
            verifiedUpdates.map((update) => renderReportCard(update, true))
          ) : (
            <EmptyReportState
              icon={ShieldCheck}
              title="No verified reports"
              body={`Reports need ${consensusThreshold} matching submissions before they become live.`}
            />
          )}
        </div>
      </section>

      <section className="rounded-lg border border-outline-variant bg-surface-container-lowest p-lg shadow-sm">
        <div className="flex items-center justify-between gap-md">
          <div>
            <p className="font-label-sm uppercase tracking-wide text-on-surface-variant">Queue</p>
            <h2 className="mt-xs font-title-md text-on-surface">Pending reports</h2>
          </div>
          <AlertTriangle size={24} className="text-secondary" />
        </div>

        <div className="mt-md grid gap-sm">
          {pendingUpdates.length > 0 ? (
            pendingUpdates.map((update) => renderReportCard(update, false))
          ) : (
            <EmptyReportState
              icon={Users}
              title="No pending reports"
              body="This page is empty until users voluntarily submit real reports."
            />
          )}
        </div>
      </section>
    </main>
  );
}

function renderReportCard(update: CommunityUpdate, verified = false) {
  return (
    <article
      key={update.key}
      className={`rounded-lg border p-md ${
        verified ? 'border-primary-fixed-dim bg-primary-fixed' : 'border-outline-variant bg-surface'
      }`}
    >
      <div className="flex items-start justify-between gap-md">
        <div className="min-w-0">
          <p className="truncate font-label-md text-on-surface">{update.locationLabel}</p>
          <p className="mt-xs font-label-sm text-on-surface-variant">
            {update.label}: {update.value}
          </p>
          {!verified && (
            <p className="mt-xs font-label-sm text-on-surface-variant">
              {update.needed} more matching reports needed before this is live.
            </p>
          )}
        </div>
        <span className="shrink-0 rounded-md bg-surface-container-lowest px-sm py-xs font-label-sm text-primary">
          {update.count}/{consensusThreshold}
        </span>
      </div>
    </article>
  );
}

function EmptyReportState(props: {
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
