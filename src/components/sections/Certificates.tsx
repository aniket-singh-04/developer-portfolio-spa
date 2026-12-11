import { useEffect, useState } from "react";
import { FaAward, FaDownload, FaExternalLinkAlt, FaFilePdf, FaTimes } from "react-icons/fa";
import { profileCertificates } from "../../data/profileEducation";
import { personalInfo } from "../../data/personal";
import type { Certificate } from "../../types";
import { getSafeUrl } from "../../utils/safeUrl";
import Button from "../ui/Button";
import SectionHeading from "../ui/SectionHeading";

export default function Certificates() {
  const [selectedCert, setSelectedCert] = useState<Certificate | null>(null);

  useEffect(() => {
    if (!selectedCert) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setSelectedCert(null);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedCert]);

  return (
    <section
      id="certificates"
      className="relative border-y border-surface-200/80 bg-surface-100/50 dark:border-surface-800/80 dark:bg-surface-900/40"
    >
      <div className="section-container">
        <SectionHeading title="Certifications" subtitle="Continuous learning" />

        {profileCertificates.length === 0 ? (
          <div className="mx-auto max-w-3xl rounded-3xl border border-dashed border-surface-300 bg-white p-8 text-center shadow-sm dark:border-surface-700 dark:bg-surface-800">
            <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-primary-100 text-primary-600 dark:bg-primary-900/30 dark:text-primary-400">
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
              <Button href={`mailto:${personalInfo.email}`} variant="secondary">
                Contact Me
              </Button>
            </div>
          </div>
        ) : (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {profileCertificates.map((cert) => (
              <div
                key={cert.id}
                onClick={() => setSelectedCert(cert)}
                className="group relative flex h-full cursor-pointer flex-col overflow-hidden rounded-2xl border border-surface-200/80 bg-white/90 p-6 shadow-sm backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-primary-400/50 hover:shadow-xl dark:border-surface-800 dark:bg-surface-900/80"
              >
                <div className="absolute left-0 top-0 h-1 w-full bg-linear-to-r from-primary-500/60 to-accent-500/60 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

                <div className="mb-4 flex items-start justify-between gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary-500/10 text-primary-600 transition-transform duration-300 group-hover:scale-110 dark:text-primary-400">
                    <FaAward className="text-xl" />
                  </div>

                  {cert.documentUrl && (
                    <span className="inline-flex items-center gap-1 rounded-full border border-emerald-500/25 bg-emerald-500/10 px-2.5 py-1 text-[11px] font-semibold text-emerald-600 dark:text-emerald-400">
                      <FaFilePdf className="text-[10px]" />
                      PDF
                    </span>
                  )}
                </div>

                <div className="mb-2 text-[11px] font-semibold uppercase tracking-wider text-accent-600 dark:text-accent-400">
                  {cert.category}
                </div>

                <h3 className="mb-2 font-display text-lg font-bold leading-snug text-surface-900 transition-colors group-hover:text-primary-500 dark:text-white">
                  {cert.title}
                </h3>

                <p className="mb-4 text-xs leading-relaxed text-surface-500 dark:text-surface-400">
                  Issued by {cert.issuer}
                </p>

                <div className="mt-auto flex items-center justify-between border-t border-surface-100 pt-4 dark:border-surface-800">
                  <span className="font-mono text-xs font-medium text-surface-500 dark:text-surface-400">
                    {cert.date}
                  </span>

                  <button
                    type="button"
                    aria-label={`View certificate ${cert.title}`}
                    onClick={(e) => {
                      e.stopPropagation();
                      setSelectedCert(cert);
                    }}
                    className="text-xs font-semibold text-primary-600 transition-colors hover:text-primary-500 hover:underline dark:text-primary-400"
                  >
                    View Details →
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Modal */}
      {selectedCert && (() => {
        const safeVerifyUrl = getSafeUrl(selectedCert.link);
        const safeDocumentUrl = getSafeUrl(selectedCert.documentUrl);

        return (
          <div className="fixed inset-0 z-100 flex items-center justify-center p-4">
            <div
              onClick={() => setSelectedCert(null)}
              className="absolute inset-0 bg-black/65 backdrop-blur-sm"
            />

            <div className="relative z-10 w-full max-w-lg overflow-hidden rounded-3xl border border-surface-200 bg-white p-6 shadow-2xl dark:border-surface-700 dark:bg-surface-900 sm:p-8">
              <div className="absolute left-0 top-0 h-1.5 w-full bg-linear-to-r from-primary-500 to-accent-500" />

              <button
                type="button"
                aria-label="Close certificate details"
                onClick={() => setSelectedCert(null)}
                className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full bg-surface-100 text-surface-500 transition-colors hover:text-surface-900 dark:bg-surface-800 dark:hover:text-white"
              >
                <FaTimes />
              </button>

              <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-primary-500/10 text-primary-600 dark:text-primary-400">
                <FaAward className="text-3xl" />
              </div>

              <div className="text-center">
                <span className="mb-2 inline-block rounded-full border border-accent-500/25 bg-accent-500/10 px-3 py-0.5 text-[11px] font-semibold uppercase tracking-wider text-accent-600 dark:text-accent-400">
                  {selectedCert.category}
                </span>

                <h3 className="mb-2 font-display text-2xl font-bold text-surface-900 dark:text-white">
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
                  <div className="mb-6 flex flex-col items-center rounded-2xl border border-surface-200 bg-surface-50 p-4 dark:border-surface-800 dark:bg-surface-800/60">
                    <p className="mb-1 text-[11px] font-semibold uppercase tracking-wider text-surface-500">
                      Credential ID
                    </p>
                    <p className="break-all font-mono text-sm font-bold text-surface-900 dark:text-white">
                      {selectedCert.credentialId}
                    </p>
                  </div>
                )}

                <div className="flex flex-col gap-3">
                  {safeDocumentUrl && (
                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                      <a
                        href={safeDocumentUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-2 rounded-xl bg-linear-to-r from-primary-600 to-primary-500 px-4 py-3 text-sm font-semibold text-white shadow-md shadow-primary-500/20 transition-all hover:from-primary-500 hover:to-accent-500"
                      >
                        <FaFilePdf className="text-sm" /> View Certificate
                      </a>
                      <a
                        href={safeDocumentUrl}
                        download={selectedCert.documentFileName ?? true}
                        className="inline-flex items-center justify-center gap-2 rounded-xl border border-surface-200 bg-surface-100 px-4 py-3 text-sm font-semibold text-surface-900 transition-colors hover:bg-surface-200 dark:border-surface-700 dark:bg-surface-800 dark:text-white dark:hover:bg-surface-700"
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
                          ? "border border-primary-500/30 bg-primary-500/10 text-primary-600 hover:bg-primary-500/20 dark:text-primary-400"
                          : "bg-linear-to-r from-primary-600 to-primary-500 text-white shadow-md shadow-primary-500/20 hover:from-primary-500 hover:to-accent-500"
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
