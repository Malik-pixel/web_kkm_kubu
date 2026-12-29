import { useEffect, useRef, useState } from 'react';
import L from 'leaflet';
import {
  Check,
  Clock,
  Copy,
  Crosshair,
  ExternalLink,
  MapPin,
  UserRound,
} from 'lucide-react';
import type { PoskoInfo } from '../types/kkm';

interface PoskoSectionProps {
  posko: PoskoInfo;
  onCopySuccess: (message: string) => void;
}

export function PoskoSection({ posko, onCopySuccess }: PoskoSectionProps) {
  const mapContainerRef = useRef<HTMLDivElement | null>(null);
  const mapRef = useRef<L.Map | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!mapContainerRef.current) return;

    if (mapRef.current) {
      mapRef.current.remove();
      mapRef.current = null;
    }

    const map = L.map(mapContainerRef.current, {
      center: [posko.lat, posko.lng],
      zoom: posko.zoom,
      zoomControl: false,
      scrollWheelZoom: false,
      attributionControl: true,
    });

    L.control.zoom({ position: 'bottomleft' }).addTo(map);

    // Free OpenStreetMap light tiles (no API key required) gently toned via CSS in index.css
    L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 19,
      attribution: '&copy; OpenStreetMap contributors',
    }).addTo(map);

    // Subtle forest-green radius highlight around Posko
    L.circle([posko.lat, posko.lng], {
      radius: 220,
      color: '#1E5631',
      weight: 1.5,
      opacity: 0.5,
      fillColor: '#1E5631',
      fillOpacity: 0.1,
    }).addTo(map);

    // Landmark pins
    posko.landmarks.forEach((lm) => {
      const landmarkIcon = L.divIcon({
        className: '',
        html: `<div class="kkm-landmark-badge"><span class="kkm-landmark-dot"></span><span>${lm.name}</span></div>`,
        iconSize: [0, 0],
        iconAnchor: [48, 12],
      });

      L.marker([lm.lat, lm.lng], { icon: landmarkIcon })
        .addTo(map)
        .bindPopup(
          `<div style="font-size:12px;line-height:1.4">
            <strong style="color:#1E5631">${lm.name}</strong><br/>
            <span style="color:#52665A">${lm.description}</span>
          </div>`,
        );
    });

    // Main Forest-Green Posko Pin
    const poskoIcon = L.divIcon({
      className: '',
      html: `
        <div class="kkm-marker-root">
          <div class="kkm-marker-label">${posko.mapMarkerLabel}</div>
          <div class="kkm-marker-dot-wrap">
            <span class="kkm-marker-ring"></span>
            <span class="kkm-marker-dot"></span>
          </div>
        </div>
      `,
      iconSize: [160, 44],
      iconAnchor: [80, 36],
    });

    L.marker([posko.lat, posko.lng], { icon: poskoIcon })
      .addTo(map)
      .bindPopup(
        `<div style="font-size:12px;line-height:1.5;min-width:190px">
          <strong style="color:#1E5631;display:block;margin-bottom:2px">${posko.mapMarkerLabel}</strong>
          <span style="color:#16241C;display:block">${posko.address}</span>
          <a href="${posko.googleMapsUrl}" target="_blank" rel="noopener noreferrer" style="color:#1E5631;display:inline-block;margin-top:6px;font-weight:600;text-decoration:underline">Buka rute di Google Maps &rarr;</a>
        </div>`,
      );

    mapRef.current = map;

    return () => {
      map.remove();
      mapRef.current = null;
    };
  }, [posko]);

  const handleCopyCoordinates = async () => {
    try {
      await navigator.clipboard.writeText(posko.coordinatesText);
      setCopied(true);
      onCopySuccess(`Koordinat ${posko.coordinatesText} berhasil disalin`);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = posko.coordinatesText;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopied(true);
      onCopySuccess(`Koordinat ${posko.coordinatesText} berhasil disalin`);
      window.setTimeout(() => setCopied(false), 2200);
    }
  };

  const cleanWa = posko.whatsappNumber?.trim() ?? '';
  const whatsappHref = cleanWa
    ? `https://wa.me/${cleanWa}?text=${encodeURIComponent(
        `Halo Kak ${posko.coordinatorName}, saya ingin menghubungi Posko ${posko.mapMarkerLabel}.`,
      )}`
    : '';
  const phoneDisplay = posko.coordinatorPhoneDisplay?.trim();

  return (
    <section
      id="posko"
      className="relative w-full scroll-mt-20 py-14 sm:py-20"
    >
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="overflow-hidden rounded-3xl border border-[#16241C]/10 bg-white/92 p-5 shadow-md backdrop-blur-md sm:p-8 lg:p-10">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
            {/* Left Info Column */}
            <div className="lg:col-span-5">
              <span className="font-sans text-xs font-semibold tracking-wider text-[#B07D32]">
                {posko.label}
              </span>

              <h2 className="font-display mt-3 text-2xl font-semibold leading-[1.2] tracking-[-0.015em] text-[#16241C] sm:text-[1.85rem]">
                {posko.address}
              </h2>

              <p className="mt-4 text-sm leading-relaxed text-[#4A5E52]">{posko.description}</p>

              <ul className="mt-6 space-y-2.5 text-xs text-[#4A5E52] sm:text-[13px]">
                <li className="flex items-center gap-2.5">
                  <Clock className="h-4 w-4 shrink-0 text-[#1E5631]" />
                  <span>{posko.hours}</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <UserRound className="h-4 w-4 shrink-0 text-[#1E5631]" />
                  <span>
                    Koordinator: {posko.coordinatorName}
                    {phoneDisplay ? ` (${phoneDisplay})` : ''}
                  </span>
                </li>
                <li className="flex items-center gap-2.5">
                  <Crosshair className="h-4 w-4 shrink-0 text-[#1E5631]" />
                  <span className="font-mono text-[#16241C]">{posko.coordinatesText}</span>
                </li>
              </ul>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                {whatsappHref ? (
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-[#1E5631] px-5 py-2.5 text-xs font-semibold text-[#F6F5F0] shadow-sm transition hover:bg-[#164225]"
                  >
                    <MapPin className="h-3.5 w-3.5" />
                    <span>Hubungi Posko</span>
                  </a>
                ) : (
                  <button
                    type="button"
                    onClick={() => onCopySuccess('Nomor kontak posko segera diperbarui')}
                    className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#1E5631] px-5 py-2.5 text-xs font-semibold text-[#F6F5F0] shadow-sm transition hover:bg-[#164225]"
                  >
                    <MapPin className="h-3.5 w-3.5" />
                    <span>Hubungi Posko</span>
                  </button>
                )}

                <button
                  type="button"
                  onClick={handleCopyCoordinates}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#16241C]/15 bg-[#F6F5F0] px-5 py-2.5 text-xs font-semibold text-[#16241C] transition hover:border-[#1E5631]/35 hover:bg-[#EAEFE9]"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[#1E5631]" />
                      <span>Tersalin</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5 text-[#52665A]" />
                      <span>Salin Koordinat</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Right Interactive Light Leaflet Map Column */}
            <div className="lg:col-span-7">
              <div className="relative isolate z-0 overflow-hidden rounded-2xl border border-[#16241C]/12 bg-[#EAEFE9]">
                {/* Top Overlay Row */}
                <div className="pointer-events-none absolute inset-x-3 top-3 z-[900] flex items-center justify-between gap-2">
                  <span className="inline-flex min-w-0 items-center gap-1.5 rounded-full border border-[#16241C]/12 bg-white/92 px-2.5 py-1 font-sans text-[11px] font-medium text-[#16241C] shadow-xs backdrop-blur-sm sm:gap-2 sm:px-3">
                    <span className="h-2 w-2 shrink-0 rounded-full bg-[#1E5631]" />
                    <span className="truncate">{posko.mapBadge}</span>
                  </span>

                  <a
                    href={posko.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="pointer-events-auto inline-flex shrink-0 items-center gap-1 rounded-full border border-[#16241C]/12 bg-white/92 px-2.5 py-1 text-[10px] font-semibold text-[#1E5631] shadow-xs backdrop-blur-sm transition hover:border-[#1E5631]/35 hover:bg-[#EAEFE9] sm:gap-1.5 sm:px-3 sm:text-[11px]"
                  >
                    <span className="hidden sm:inline">Buka di </span>
                    <span>Google Maps</span>
                    <ExternalLink className="h-3 w-3 shrink-0" />
                  </a>
                </div>

                {/* Leaflet Mount Point */}
                <div
                  ref={mapContainerRef}
                  className="kkm-leaflet-container h-[310px] w-full sm:h-[360px]"
                  aria-label="Peta interaktif lokasi Posko KKM"
                />

                {/* Bottom Overlay Info Bar */}
                <div className="flex flex-col gap-1 border-t border-[#16241C]/10 bg-[#F6F5F0] px-4 py-2.5 text-[11px] sm:flex-row sm:items-center sm:justify-between">
                  <span className="text-[#52665A]">{posko.mapFooterLeft}</span>
                  <span className="font-semibold text-[#1E5631]">{posko.mapFooterRight}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
