import React, { FormEvent, useEffect, useMemo, useState } from 'react';
import { LocateFixed, Send, ShieldCheck } from 'lucide-react';
import { consensusThreshold, reportCategories } from '../data';
import { CommunityReportInput, CommunityUpdate, ReportCategory, UserLocation } from '../types';

interface ToolsProps {
  communityUpdates: CommunityUpdate[];
  onAddCommunityReport: (report: CommunityReportInput) => void;
  onRequestLocation: () => void;
  userLocation: UserLocation;
}

export function Tools({ communityUpdates, onAddCommunityReport, onRequestLocation, userLocation }: ToolsProps) {
  const [locationLabel, setLocationLabel] = useState(defaultLocationLabel(userLocation));
  const [reportCategory, setReportCategory] = useState<ReportCategory>(reportCategories[0].id);
  const [reportValue, setReportValue] = useState(reportCategories[0].options[0]);
  const [submitMessage, setSubmitMessage] = useState('');
  const selectedReportCategory = reportCategories.find((category) => category.id === reportCategory) ?? reportCategories[0];
  const pendingUpdates = communityUpdates.filter((update) => !update.verified);
  const verifiedUpdates = communityUpdates.filter((update) => update.verified);

  useEffect(() => {
    if (userLocation.status === 'granted') {
      setLocationLabel(defaultLocationLabel(userLocation));
    }
  }, [userLocation]);

  const currentLocationPayload = useMemo(
    () =>
      userLocation.status === 'granted'
        ? {
            latitude: userLocation.latitude,
            longitude: userLocation.longitude,
            accuracy: userLocation.accuracy,
          }
        : {},
    [userLocation],
  );

  function handleReportCategoryChange(value: ReportCategory) {
    const nextCategory = reportCategories.find((category) => category.id === value) ?? reportCategories[0];
    setReportCategory(nextCategory.id);
    setReportValue(nextCategory.options[0]);
  }

  function handleSubmitReport(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const cleanedLocationLabel = locationLabel.trim();

    if (!cleanedLocationLabel) {
      setSubmitMessage('Add a real location label before submitting.');
      return;
    }

    onAddCommunityReport({
      ...currentLocationPayload,
      locationLabel: cleanedLocationLabel,
      category: reportCategory,
      value: reportValue,
    });
    setSubmitMessage('Thanks. Your anonymous report was added to the consensus queue.');
  }

  return (
    <main className="mx-auto grid w-full max-w-7xl gap-lg xl:grid-cols-[1fr_380px]">
      <section className="rounded-lg border border-outline-variant bg-surface-container-lowest p-lg shadow-sm">
        <div className="flex flex-col gap-md lg:flex-row lg:items-start lg:justify-between">
          <div>
            <div className="flex items-center gap-sm">
              <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-primary text-on-primary">
                <ShieldCheck size={22} />
              </div>
              <div>
                <p className="font-label-sm uppercase tracking-wide text-on-surface-variant">Voluntary report</p>
                <h2 className="font-title-md text-on-surface">Submit a real-time update</h2>
              </div>
            </div>
            <p className="mt-sm max-w-2xl font-body-md text-on-surface-variant">
              No account needed. This report will stay pending until {consensusThreshold} people submit the same
              location, report type, and status.
            </p>
          </div>
          <button
            onClick={onRequestLocation}
            className="flex h-11 w-fit items-center gap-sm rounded-lg border border-outline-variant px-md text-primary hover:bg-primary-fixed"
          >
            <LocateFixed size={18} />
            <span className="font-label-md">Request location</span>
          </button>
        </div>

        <form className="mt-lg grid gap-md" onSubmit={handleSubmitReport}>
          <label className="grid gap-xs">
            <span className="font-label-md text-on-surface-variant">Where are you reporting from?</span>
            <input
              className="h-11 rounded-lg border border-outline-variant bg-surface-container-low px-md font-label-md text-on-surface outline-none focus:border-primary"
              onChange={(event) => setLocationLabel(event.target.value)}
              placeholder="Use current location or type a station/area"
              value={locationLabel}
            />
            <span className="font-label-sm text-on-surface-variant">
              {userLocation.status === 'granted'
                ? `Using browser coordinates with about ${Math.round(userLocation.accuracy ?? 0)}m accuracy.`
                : 'Allow browser location or type the station/area manually.'}
            </span>
          </label>

          <div className="grid gap-md lg:grid-cols-2">
            <label className="grid gap-xs">
              <span className="font-label-md text-on-surface-variant">Report type</span>
              <select
                className="h-11 rounded-lg border border-outline-variant bg-surface-container-low px-md font-label-md text-on-surface outline-none focus:border-primary"
                onChange={(event) => handleReportCategoryChange(event.target.value as ReportCategory)}
                value={reportCategory}
              >
                {reportCategories.map((category) => (
                  <option key={category.id} value={category.id}>
                    {category.label}
                  </option>
                ))}
              </select>
              <span className="font-label-sm text-on-surface-variant">{selectedReportCategory.help}</span>
            </label>

            <label className="grid gap-xs">
              <span className="font-label-md text-on-surface-variant">Observed status</span>
              <select
                className="h-11 rounded-lg border border-outline-variant bg-surface-container-low px-md font-label-md text-on-surface outline-none focus:border-primary"
                onChange={(event) => setReportValue(event.target.value)}
                value={reportValue}
              >
                {selectedReportCategory.options.map((option) => (
                  <option key={option}>{option}</option>
                ))}
              </select>
            </label>
          </div>

          <button className="flex h-11 w-fit items-center justify-center gap-sm rounded-lg bg-primary px-lg text-on-primary transition-colors hover:bg-primary-container">
            <Send size={18} />
            <span className="font-label-md">Submit anonymous report</span>
          </button>
        </form>

        {submitMessage && (
          <div className="mt-md rounded-lg border border-primary-fixed-dim bg-primary-fixed px-md py-sm font-label-md text-on-primary-fixed">
            {submitMessage}
          </div>
        )}
      </section>

      <aside className="rounded-lg border border-outline-variant bg-surface-container-lowest p-lg shadow-sm">
        <p className="font-label-sm uppercase tracking-wide text-on-surface-variant">Consensus queue</p>
        <h2 className="mt-xs font-title-md text-on-surface">Real submissions only</h2>

        <div className="mt-md grid gap-sm">
          {[...verifiedUpdates, ...pendingUpdates].length > 0 ? (
            [...verifiedUpdates, ...pendingUpdates].map((update) => (
              <div key={update.key} className="rounded-lg bg-surface p-md">
                <div className="flex items-center justify-between gap-sm">
                  <span className="truncate font-label-md text-on-surface">{update.locationLabel}</span>
                  <span
                    className={`shrink-0 rounded px-xs py-[2px] font-label-sm ${
                      update.verified
                        ? 'bg-primary text-on-primary'
                        : 'bg-surface-container-lowest text-on-surface-variant'
                    }`}
                  >
                    {update.count}/{consensusThreshold}
                  </span>
                </div>
                <p className="mt-xs truncate font-label-sm text-on-surface-variant">
                  {update.label}: {update.value}
                </p>
              </div>
            ))
          ) : (
            <div className="rounded-lg border border-dashed border-outline-variant bg-surface p-lg text-center">
              <ShieldCheck size={24} className="mx-auto text-on-surface-variant" />
              <p className="mt-sm font-label-md text-on-surface">No reports yet</p>
              <p className="mt-xs font-label-sm text-on-surface-variant">
                The queue starts empty because all previous sample data has been removed.
              </p>
            </div>
          )}
        </div>
      </aside>
    </main>
  );
}

function defaultLocationLabel(location: UserLocation) {
  if (location.status === 'granted' && location.latitude != null && location.longitude != null) {
    return `Current location ${location.latitude.toFixed(5)}, ${location.longitude.toFixed(5)}`;
  }

  return '';
}
