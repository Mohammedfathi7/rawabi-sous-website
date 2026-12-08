"use client";

import { useEffect, useId, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { useConsent } from "./ConsentProvider";

const actionBtn = "inline-flex items-center justify-center rounded-full px-5 py-3 text-sm font-semibold transition duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-accent";
const primaryBtn = `${actionBtn} bg-accent text-bg hover:shadow-[0_10px_30px_-8px_rgba(46,230,166,.65)]`;
const ghostBtn = `${actionBtn} border border-white/25 text-ink hover:border-accent hover:text-accent`;

function Switch({
  checked,
  disabled,
  label,
  onChange,
}: {
  checked: boolean;
  disabled?: boolean;
  label: string;
  onChange?: (value: boolean) => void;
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      disabled={disabled}
      onClick={() => onChange?.(!checked)}
      className={`relative h-7 w-12 shrink-0 rounded-full transition ${checked ? "bg-accent" : "bg-white/20"} ${disabled ? "cursor-not-allowed opacity-70" : "hover:brightness-110"}`}
    >
      <span className={`absolute top-0.5 h-6 w-6 rounded-full bg-bg transition-all ${checked ? "end-0.5" : "start-0.5"}`} />
    </button>
  );
}

function CategoryRow({
  title,
  description,
  checked,
  locked,
  onChange,
}: {
  title: string;
  description: string;
  checked: boolean;
  locked?: boolean;
  onChange?: (value: boolean) => void;
}) {
  return (
    <div className="flex items-start gap-4 rounded-2xl border border-line bg-surface2 p-4">
      <div className="min-w-0 flex-1">
        <p className="font-semibold text-ink">{title}</p>
        <p className="mt-1 text-sm text-mute">{description}</p>
        {locked && <p className="mt-2 text-xs font-semibold text-accent">مفعّلة دائماً ولا يمكن إيقافها</p>}
      </div>
      <Switch checked={checked} disabled={locked} label={title} onChange={onChange} />
    </div>
  );
}

function PreferencesModal() {
  const titleId = useId();
  const descId = useId();
  const panelRef = useRef<HTMLDivElement>(null);
  const { prefs, preferencesOpen, closePreferences, savePreferences, rejectNonEssential } = useConsent();
  const [analytics, setAnalytics] = useState(false);
  const [marketing, setMarketing] = useState(false);

  useEffect(() => {
    if (!preferencesOpen) return;
    setAnalytics(Boolean(prefs?.analytics));
    setMarketing(Boolean(prefs?.marketing));
  }, [preferencesOpen, prefs]);

  useEffect(() => {
    if (!preferencesOpen) return;
    const panel = panelRef.current;
    const previous = document.activeElement as HTMLElement | null;
    const focusables = () =>
      Array.from(panel?.querySelectorAll<HTMLElement>("button, [href], input, select, textarea, [tabindex]:not([tabindex='-1'])") ?? [])
        .filter((el) => !el.hasAttribute("disabled"));

    focusables()[0]?.focus();
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        closePreferences();
        return;
      }
      if (event.key !== "Tab") return;
      const items = focusables();
      if (items.length === 0) return;
      const first = items[0];
      const last = items[items.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = originalOverflow;
      previous?.focus();
    };
  }, [preferencesOpen, closePreferences]);

  return (
    <AnimatePresence>
      {preferencesOpen && (
        <motion.div
          className="fixed inset-0 z-[70] grid place-items-end p-4 sm:place-items-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <button type="button" className="absolute inset-0 bg-black/70" aria-label="إغلاق إعدادات ملفات تعريف الارتباط" onClick={closePreferences} />
          <motion.div
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby={titleId}
            aria-describedby={descId}
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 24 }}
            className="relative z-10 max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-3xl border border-line bg-surface p-6 shadow-2xl md:p-8"
          >
            <h2 id={titleId} className="text-2xl font-bold">تخصيص ملفات تعريف الارتباط</h2>
            <p id={descId} className="mt-3 text-sm text-mute">
              يمكنك اختيار فئات التتبع التي تسمح بها. ملفات الارتباط الضرورية تبقى مفعّلة لتشغيل الموقع.
            </p>
            <div className="mt-6 space-y-3">
              <CategoryRow
                title="ملفات ضرورية"
                description="لازمة لتشغيل الموقع بشكل أساسي، وحفظ تفضيلات الموافقة، وحماية الجلسة."
                checked
                locked
              />
              <CategoryRow
                title="ملفات تحليلية"
                description="تُستخدم لقياس أداء الموقع وسلوك الزوار، ولا تُحمَّل إلا بعد موافقتك."
                checked={analytics}
                onChange={setAnalytics}
              />
              <CategoryRow
                title="ملفات تسويقية"
                description="تُستخدم للإعلانات، وإعادة الاستهداف، وقياس التحويلات، ولا تُحمَّل إلا بعد موافقتك."
                checked={marketing}
                onChange={setMarketing}
              />
            </div>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <button type="button" className={primaryBtn} onClick={() => savePreferences({ analytics, marketing })}>
                حفظ التفضيلات
              </button>
              <button type="button" className={ghostBtn} onClick={rejectNonEssential}>
                رفض غير الضروري
              </button>
              <button type="button" className={ghostBtn} onClick={closePreferences}>
                إلغاء
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export function CookieConsent() {
  const { ready, decided, acceptAll, rejectNonEssential, openPreferences } = useConsent();
  const showBanner = ready && !decided;

  return (
    <>
      <AnimatePresence>
        {showBanner && (
          <motion.div
            role="region"
            aria-label="موافقة ملفات تعريف الارتباط"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 24 }}
            className="fixed inset-x-0 bottom-0 z-[60] p-4"
          >
            <div className="mx-auto max-w-6xl rounded-3xl border border-line bg-surface/95 p-5 shadow-2xl backdrop-blur-xl md:p-6">
              <p className="text-lg font-bold">ملفات تعريف الارتباط والتتبع</p>
              <p className="mt-2 max-w-4xl text-sm leading-loose text-mute">
                يستخدم موقعنا ملفات تعريف الارتباط وتقنيات التتبع (مثل البكسل) لتشغيل الموقع، وتحليل الاستخدام، وقياس الحملات الإعلانية. يمكنك قبول الكل، رفض التتبع غير الضروري، أو تخصيص تفضيلاتك. التفاصيل الكاملة في{" "}
                <Link href="/privacy-policy" className="font-semibold text-accent underline-offset-4 hover:underline">سياسة الخصوصية</Link>.
              </p>
              <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <button type="button" className={primaryBtn} onClick={acceptAll}>قبول الكل</button>
                <button type="button" className={ghostBtn} onClick={rejectNonEssential}>رفض ملفات التتبع غير الضرورية</button>
                <button type="button" className={ghostBtn} onClick={openPreferences}>تخصيص</button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      <PreferencesModal />
    </>
  );
}
