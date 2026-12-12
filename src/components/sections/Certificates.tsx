import { useCallback, useEffect, useMemo, useState } from "react";
import {
  FaAward,
  FaCheck,
  FaChevronLeft,
  FaChevronRight,
  FaCopy,
  FaDownload,
  FaExternalLinkAlt,
  FaFilePdf,
  FaTimes,
} from "react-icons/fa";
import { personalInfo } from "../../data/personal";
import { profileCertificates } from "../../data/profileEducation";
import type { Certificate } from "../../types";
import { getSafeUrl } from "../../utils/safeUrl";
import Button from "../ui/Button";
import Reveal from "../ui/Reveal";
import SectionHeading from "../ui/SectionHeading";
import SpotlightCard from "../ui/SpotlightCard";

const filterButtonClass = (active: boolean) =>
  `cursor-pointer rounded-xl border px-3 py-1.5 font-mono text-[11px] font-semibold transition-all duration-200 sm:px-3.5 sm:py-2 sm:text-xs ${
    active
      ? "border-primary-500/60 bg-linear-to-r from-primary-600 to-accent-500 text-white shadow-md shadow-primary-500/20"
      : "bento-card text-surface-600 hover:border-primary-400/50 hover:text-surface-900 dark:text-surface-400 dark:hover:text-white"
  }`;

export default function Certificates() {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [selectedCert, setSelectedCert] = useState<Certificate | null>(null);
  const [copiedId, setCopiedId] = useState(false);

  const categories = useMemo(() => {
    const unique = Array.from(new Set(profileCertificates.map((c) => c.category)));
    return [
      { label: "All", count: profileCertificates.length },
      ...unique.map((cat) => ({
        label: cat,
        count: profileCertificates.filter((c) => c.category === cat).length,
      })),
    ];
  }, []);

  const filteredCertificates = useMemo(
    () =>
      selectedCategory === "All"
        ? profileCertificates
        : profileCertificates.filter((c) => c.category === selectedCategory),
    [selectedCategory]
  );

  const selectedIndex = selectedCert
    ? filteredCertificates.findIndex((c) => c.id === selectedCert.id)
    : -1;

  const navigateModal = useCallback(
    (direction: -1 | 1) => {
      if (selectedIndex === -1 || filteredCertificates.length <= 1) return;
      const nextIndex =
        (selectedIndex + direction + filteredCertificates.length) %
        filteredCertificates.length;
      setSelectedCert(filteredCertificates[nextIndex]);
      setCopiedId(false);
    },
    [filteredCertificates, selectedIndex]
  );

  useEffect(() => {
    if (!selectedCert) return;

    document.body.style.overflow = "hidden";
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setSelectedCert(null);
      } else if (event.key === "ArrowLeft") {
        navigateModal(-1);
      } else if (event.key === "ArrowRight") {
        navigateModal(1);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [navigateModal, selectedCert]);

  const handleCopyCredentialId = async (id: string) => {
    try {
      await navigator.clipboard.writeText(id);
      setCopiedId(true);
      window.setTimeout(() => setCopiedId(false), 1600);
    } catch {
      // Clipboard unavailable
    }
  };

  return (
    <section
      id="certificates"
      className="relative border-y border-surface-200/70 bg-surface-100/40 dark:border-white/6 dark:bg-white/2"
    >
      <div className="section-container">
        <Reveal>
          <SectionHeading title="Certifications" subtitle="Verified credentials" />
        </Reveal>

        {profileCertificates.length === 0 ? (
          <div className="bento-card mx-auto max-w-3xl rounded-3xl p-8 text-center">
            <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-primary-500/10 text-primary-600 dark:text-accent-400">
              <FaAward className="text-2xl" />
            </div>

            <h3 className="mb-3 font-display text-2xl font-bold text-surface-900 dark:text-white">
              Certificates will be added soon.
            </h3>

            <p className="mx-auto mb-6 max-w-xl text-sm leading-relaxed text-surface-600 dark:text-surface-400">
              For now, please refer to my education, projects, and resume.
            </p>

            <div className="flex flex-wrap items-center justify-center gap-3">
              <Button href={personalInfo.resumeLink} download>
                Download Resume
              </Button>
              <Button href={getSafeUrl(`mailto:${personalInfo.email}`) ?? '#'} variant="secondary">
                Contact Me
              </Button>
            </div>
          </div>
        ) : (
          <>
            {categories.length > 2 && (
              <Reveal delayMs={60}>
                <div className="mb-10 flex flex-wrap justify-center gap-2">
                  {categories.map((cat) => (
                    <button
                      key={cat.label}
                      type="button"
                      aria-pressed={selectedCategory === cat.label}
                      onClick={() => setSelectedCategory(cat.label)}
                      className={filterButtonClass(selectedCategory === cat.label)}
                    >
                      {cat.label} ({cat.count})
                    </button>
                  ))}
                </div>
              </Reveal>
            )}

            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {filteredCertificates.map((cert) => {
                const safeDocUrl = getSafeUrl(cert.documentUrl);
                const safeVerifyUrl = getSafeUrl(cert.link);

                return (
                  <SpotlightCard
                    key={cert.id}
                    onClick={() => {
                      setSelectedCert(cert);
                      setCopiedId(false);
                    }}
                    className="group flex h-full min-w-0 cursor-pointer flex-col overflow-hidden rounded-2xl p-5 transition-transform duration-300 hover:-translate-y-1 hover:border-primary-400/50 sm:p-6"
                  >
                    <div className="absolute left-0 top-0 h-1 w-full bg-linear-to-r from-primary-500 to-accent-400 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

                    <div className="mb-4 flex items-start justify-between gap-3">
                      <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-primary-500/20 bg-primary-500/10 text-primary-600 transition-transform duration-300 group-hover:scale-110 dark:text-accent-400">
                        <FaAward className="text-lg" />
                      </div>

                      <div className="flex items-center gap-1.5">
                        {safeDocUrl && (
                          <span className="inline-flex items-center gap-1 rounded-full border border-emerald-500/25 bg-emerald-500/10 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-emerald-600 dark:text-emerald-400">
                            <FaFilePdf className="text-[10px]" />
                            PDF
                          </span>
                        )}
                        <span className="rounded-full border border-surface-200/80 bg-surface-100/80 px-2.5 py-0.5 font-mono text-[10px] font-medium text-surface-500 dark:border-white/10 dark:bg-white/5 dark:text-surface-400">
                          {cert.date}
                        </span>
                      </div>
                    </div>

                    <div className="mb-1.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-primary-600 dark:text-accent-400">
                      {cert.category}
                    </div>

                    <h3 className="mb-2 font-display text-lg font-bold leading-snug text-surface-900 transition-colors group-hover:text-primary-500 dark:text-white">
                      {cert.title}
                    </h3>

                    <p className="mb-4 text-xs leading-relaxed text-surface-500 dark:text-surface-400">
                      Issued by {cert.issuer}
                    </p>

                    {cert.credentialId && (
                      <div className="mb-4 truncate rounded-lg border border-surface-200/70 bg-surface-50/80 px-2.5 py-1.5 font-mono text-[10px] text-surface-600 dark:border-white/8 dark:bg-white/4 dark:text-surface-300">
                        ID: {cert.credentialId}
                      </div>
                    )}

                    <div className="mt-auto flex flex-wrap items-center justify-between gap-2 border-t border-surface-200/70 pt-4 dark:border-white/8">
                      <div className="flex items-center gap-2">
                        {safeDocUrl && (
                          <a
                            href={safeDocUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={(e) => e.stopPropagation()}
                            className="inline-flex items-center gap-1 rounded-lg border border-emerald-500/25 bg-emerald-500/10 px-2.5 py-1 font-mono text-[11px] font-semibold text-emerald-600 transition-colors hover:bg-emerald-500/20 dark:text-emerald-400"
                          >
                            <FaFilePdf className="text-[10px]" />
                            View
                          </a>
                        )}
                        {safeVerifyUrl && (
                          <a
                            href={safeVerifyUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={(e) => e.stopPropagation()}
                            className="inline-flex items-center gap-1 rounded-lg border border-surface-200/80 bg-surface-50 px-2.5 py-1 font-mono text-[11px] font-semibold text-surface-600 transition-colors hover:border-primary-400/50 hover:text-primary-600 dark:border-white/10 dark:bg-white/5 dark:text-surface-300 dark:hover:text-accent-400"
                          >
                            Verify
                            <FaExternalLinkAlt className="text-[9px]" />
                          </a>
                        )}
                      </div>

                      <button
                        type="button"
                        aria-label={`View certificate ${cert.title}`}
                        onClick={(e) => {
                          e.stopPropagation();
                          setSelectedCert(cert);
                          setCopiedId(false);
                        }}
                        className="cursor-pointer font-mono text-xs font-semibold text-primary-600 transition-colors hover:text-accent-500 dark:text-accent-400"
                      >
                        Details →
                      </button>
                    </div>
                  </SpotlightCard>
                );
              })}
            </div>
          </>
        )}
      </div>

      {/* Certificate Inspection Modal */}
      {selectedCert && (() => {
        const safeVerifyUrl = getSafeUrl(selectedCert.link);
        const safeDocumentUrl = getSafeUrl(selectedCert.documentUrl);

        return (
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="certificate-modal-title"
            className="fixed inset-0 z-100 flex items-center justify-center p-4"
          >
            <div
              onClick={() => setSelectedCert(null)}
              className="absolute inset-0 bg-black/70 backdrop-blur-sm"
            />

            <div className="bento-card relative z-10 max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-3xl p-5 sm:p-8">
              <div className="absolute left-0 top-0 h-1 w-full bg-linear-to-r from-primary-500 to-accent-400" />

              {/* Top Bar with Prev/Next + Close */}
              <div className="mb-4 flex items-center justify-between">
                <div className="flex items-center gap-1.5">
                  {filteredCertificates.length > 1 && (
                    <>
                      <button
                        type="button"
                        aria-label="Previous certificate"
                        onClick={() => navigateModal(-1)}
                        className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-surface-200/80 bg-surface-100 text-surface-600 transition-colors hover:border-primary-400 hover:text-primary-600 dark:border-white/10 dark:bg-white/5 dark:text-surface-300"
                      >
                        <FaChevronLeft className="text-xs" />
                      </button>
                      <span className="px-1.5 font-mono text-[11px] text-surface-500">
                        {selectedIndex + 1}/{filteredCertificates.length}
                      </span>
                      <button
                        type="button"
                        aria-label="Next certificate"
                        onClick={() => navigateModal(1)}
                        className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-surface-200/80 bg-surface-100 text-surface-600 transition-colors hover:border-primary-400 hover:text-primary-600 dark:border-white/10 dark:bg-white/5 dark:text-surface-300"
                      >
                        <FaChevronRight className="text-xs" />
                      </button>
                    </>
                  )}
                </div>

                <button
                  type="button"
                  aria-label="Close certificate details"
                  onClick={() => setSelectedCert(null)}
                  className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-surface-200/80 bg-surface-100 text-surface-500 transition-colors hover:text-surface-900 dark:border-white/10 dark:bg-white/5 dark:hover:text-white"
                >
                  <FaTimes className="text-xs" />
                </button>
              </div>

              <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl border border-primary-500/20 bg-primary-500/10 text-primary-600 dark:text-accent-400">
                <FaAward className="text-2xl" />
              </div>

              <div className="text-center">
                <span className="mb-2 inline-block rounded-full border border-primary-500/25 bg-primary-500/10 px-3 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-primary-600 dark:text-accent-400">
                  {selectedCert.category}
                </span>

                <h3
                  id="certificate-modal-title"
                  className="mb-2 font-display text-2xl font-bold text-surface-900 dark:text-white"
                >
                  {selectedCert.title}
                </h3>

                <p className="mb-6 text-sm text-surface-600 dark:text-surface-300">
                  Issued by{" "}
                  <span className="font-semibold text-surface-900 dark:text-white">
                    {selectedCert.issuer}
                  </span>{" "}
                  • {selectedCert.date}
                </p>

                {selectedCert.credentialId && (
                  <div className="mb-6 flex items-center justify-between gap-3 rounded-2xl border border-surface-200/80 bg-surface-50 p-4 text-left dark:border-white/10 dark:bg-white/5">
                    <div className="min-w-0">
                      <p className="mb-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-surface-500">
                        Credential ID
                      </p>
                      <p className="break-all font-mono text-xs font-bold text-surface-900 dark:text-white sm:text-sm">
                        {selectedCert.credentialId}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleCopyCredentialId(selectedCert.credentialId!)}
                      aria-label="Copy credential ID"
                      className="inline-flex h-8 shrink-0 cursor-pointer items-center gap-1.5 rounded-lg border border-surface-200 bg-white px-2.5 font-mono text-[11px] font-semibold text-surface-600 transition-colors hover:border-primary-400 hover:text-primary-600 dark:border-white/10 dark:bg-white/5 dark:text-surface-300"
                    >
                      {copiedId ? (
                        <>
                          <FaCheck className="text-[10px] text-emerald-500" />
                          <span className="text-emerald-500">Copied</span>
                        </>
                      ) : (
                        <>
                          <FaCopy className="text-[10px]" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  </div>
                )}

                <div className="flex flex-col gap-3">
                  {safeDocumentUrl && (
                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                      <a
                        href={safeDocumentUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-2 rounded-xl bg-linear-to-r from-primary-600 to-accent-500 px-4 py-3 text-sm font-semibold text-white shadow-md shadow-primary-500/20 transition-all hover:opacity-95"
                      >
                        <FaFilePdf className="text-sm" /> View Certificate
                      </a>
                      <a
                        href={safeDocumentUrl}
                        download={selectedCert.documentFileName ?? true}
                        className="inline-flex items-center justify-center gap-2 rounded-xl border border-surface-200 bg-surface-100 px-4 py-3 text-sm font-semibold text-surface-900 transition-colors hover:bg-surface-200 dark:border-white/10 dark:bg-white/5 dark:text-white dark:hover:bg-white/10"
                      >
                        <FaDownload className="text-sm" /> Download PDF
                      </a>
                    </div>
                  )}

                  {safeVerifyUrl && (
                    <a
                      href={safeVerifyUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`inline-flex w-full items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold transition-colors ${
                        safeDocumentUrl
                          ? "border border-primary-500/30 bg-primary-500/10 text-primary-600 hover:bg-primary-500/20 dark:text-accent-400"
                          : "bg-linear-to-r from-primary-600 to-accent-500 text-white shadow-md shadow-primary-500/20 hover:opacity-95"
                      }`}
                    >
                      Verify Credential <FaExternalLinkAlt className="text-xs" />
                    </a>
                  )}

                  {!safeDocumentUrl && !safeVerifyUrl && (
                    <p className="text-sm text-surface-500">
                      No certificate file or verification link available
                    </p>
                  )}
                </div>
              </div>
            </div>
          </div>
        );
      })()}
    </section>
  );
}
