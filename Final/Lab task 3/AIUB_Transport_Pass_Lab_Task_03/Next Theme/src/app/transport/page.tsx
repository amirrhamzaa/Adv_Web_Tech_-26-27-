"use client";

import { useEffect, useMemo, useState, type ChangeEvent, type FormEvent } from "react";
import Link from "next/link";
import { Eye, EyeOff, BusFront, ArrowLeft, ShieldCheck } from "lucide-react";
import FormField from "./components/FormField";
import StrengthMeter from "./components/StrengthMeter";
import PassCard, { type PassApplication } from "./components/PassCard";
import { initialFormValues, validate, type TransportFormValues } from "./validate";

const STORAGE_KEY = "aiub-transport-pass-application";
const routes = ["Uttara", "Mirpur", "Dhanmondi", "Banasree", "Mohammadpur"];
const pickupSlots = ["7:00 AM", "8:30 AM", "10:00 AM"];
const allTouched: Record<keyof TransportFormValues, boolean> = {
  fullName: true,
  studentId: true,
  email: true,
  mobile: true,
  route: true,
  pickupSlot: true,
  months: true,
  password: true,
  confirmPassword: true,
  terms: true,
};

const inputClasses = {
  normal: "w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-4 focus:ring-blue-100",
  error: "w-full rounded-xl border border-red-400 bg-red-50/40 px-4 py-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-red-500 focus:ring-4 focus:ring-red-100",
  valid: "w-full rounded-xl border border-emerald-400 bg-emerald-50/30 px-4 py-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-emerald-500 focus:ring-4 focus:ring-emerald-100",
};

export default function TransportPage() {
  const [values, setValues] = useState<TransportFormValues>(initialFormValues);
  const [touched, setTouched] = useState<Partial<Record<keyof TransportFormValues, boolean>>>({});
  const [application, setApplication] = useState<PassApplication | null>(null);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  useEffect(() => {
    const savedApplication = window.localStorage.getItem(STORAGE_KEY);
    if (!savedApplication) return;
    try {
      const parsed = JSON.parse(savedApplication) as PassApplication;
      if (
        typeof parsed.fullName === "string" &&
        typeof parsed.studentId === "string" &&
        typeof parsed.route === "string" &&
        typeof parsed.pickupSlot === "string" &&
        Number.isInteger(parsed.months) &&
        typeof parsed.totalFee === "number"
      ) {
        setApplication(parsed);
      }
    } catch {
      window.localStorage.removeItem(STORAGE_KEY);
    }
  }, []);

  const errors = useMemo(() => validate(values), [values]);
  const visibleErrors = Object.fromEntries(
    Object.entries(errors).filter(([field]) => touched[field as keyof TransportFormValues]),
  );
  const errorCount = Object.keys(visibleErrors).length;
  const hasErrors = Object.keys(errors).length > 0;

  function updateField<K extends keyof TransportFormValues>(field: K, value: TransportFormValues[K]) {
    setValues((current) => ({ ...current, [field]: value }));
  }

  function handleTextChange(field: Exclude<keyof TransportFormValues, "terms">) {
    return (event: ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
      updateField(field, event.target.value as never);
    };
  }

  function fieldClass(field: keyof TransportFormValues) {
    if (touched[field] && errors[field]) return inputClasses.error;
    if (touched[field] && !errors[field]) return inputClasses.valid;
    return inputClasses.normal;
  }

  function passwordFieldClass(field: "password" | "confirmPassword") {
    if (touched[field] && errors[field]) return "w-full rounded-xl border border-red-400 bg-red-50/40 px-4 py-3 pr-12 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-red-500 focus:ring-4 focus:ring-red-100";
    if (touched[field] && !errors[field]) return "w-full rounded-xl border border-emerald-400 bg-emerald-50/30 px-4 py-3 pr-12 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-emerald-500 focus:ring-4 focus:ring-emerald-100";
    return "w-full rounded-xl border border-slate-300 bg-white px-4 py-3 pr-12 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-4 focus:ring-blue-100";
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setTouched(allTouched);
    const currentErrors = validate(values);
    if (Object.keys(currentErrors).length > 0) return;

    const months = Number(values.months);
    const submittedApplication: PassApplication = {
      fullName: values.fullName.trim(),
      studentId: values.studentId,
      route: values.route,
      pickupSlot: values.pickupSlot,
      months,
      totalFee: 1500 * months,
    };
    setApplication(submittedApplication);
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(submittedApplication));
  }

  function handleApplyAgain() {
    setValues(initialFormValues);
    setTouched({});
    setApplication(null);
    setShowPassword(false);
    setShowConfirmPassword(false);
    window.localStorage.removeItem(STORAGE_KEY);
  }

  if (application) {
    return (
      <main className="min-h-screen bg-slate-50 px-4 py-10 sm:px-6 sm:py-14">
        <div className="mx-auto mb-7 flex max-w-2xl items-center justify-between">
          <Link href="/" className="inline-flex items-center gap-2 text-sm font-semibold text-slate-600 transition hover:text-blue-700">
            <ArrowLeft size={16} /> Home
          </Link>
          <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-emerald-700">
            <ShieldCheck size={16} /> AIUB Transport
          </span>
        </div>
        <PassCard application={application} onApplyAgain={handleApplyAgain} />
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-slate-50 px-4 py-8 sm:px-6 sm:py-12">
      <div className="mx-auto max-w-5xl">
        <div className="mb-6 flex items-center justify-between">
          <Link href="/" className="inline-flex items-center gap-2 text-sm font-semibold text-slate-600 transition hover:text-blue-700">
            <ArrowLeft size={16} /> Home
          </Link>
          <span className="hidden items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-500 sm:inline-flex">
            <ShieldCheck size={16} className="text-blue-600" /> Secure student application
          </span>
        </div>

        <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-xl shadow-slate-200/60">
          <div className="bg-gradient-to-r from-blue-950 via-blue-900 to-indigo-900 px-6 py-8 text-white sm:px-10 sm:py-10">
            <div className="flex items-center gap-4">
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-white/10 ring-1 ring-white/20">
                <BusFront size={29} />
              </div>
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-blue-200">American International University-Bangladesh</p>
                <h1 className="mt-1 text-2xl font-extrabold tracking-tight sm:text-3xl">Monthly Transport Pass</h1>
              </div>
            </div>
            <p className="mt-5 max-w-2xl text-sm leading-6 text-blue-100 sm:text-base">
              Apply for your AIUB student bus pass. Complete every field correctly to submit your application.
            </p>
            <div className="mt-6 flex flex-wrap gap-3 text-xs font-semibold text-blue-100">
              <span className="rounded-full border border-white/20 bg-white/10 px-3 py-1.5">1,500 Tk / month</span>
              <span className="rounded-full border border-white/20 bg-white/10 px-3 py-1.5">1–6 months</span>
              <span className="rounded-full border border-white/20 bg-white/10 px-3 py-1.5">Student service</span>
            </div>
          </div>

          <form onSubmit={handleSubmit} noValidate className="p-5 sm:p-8 lg:p-10">
            <div className="mb-7 flex items-start justify-between gap-4">
              <div>
                <h2 className="text-xl font-bold text-slate-900">Student application form</h2>
                <p className="mt-1 text-sm text-slate-500">Fields marked with * are required.</p>
              </div>
              <span className="rounded-lg bg-blue-50 px-3 py-1.5 text-xs font-bold text-blue-700">10 fields</span>
            </div>

            <div className="grid grid-cols-1 gap-x-6 gap-y-5 md:grid-cols-2">
              <FormField id="fullName" label="Full Name *" error={touched.fullName ? errors.fullName : undefined} valid={!!touched.fullName && !errors.fullName}>
                <input id="fullName" name="fullName" type="text" autoComplete="name" placeholder="Enter your full name" value={values.fullName} onChange={handleTextChange("fullName")} onBlur={() => setTouched((current) => ({ ...current, fullName: true }))} className={fieldClass("fullName")} />
              </FormField>

              <FormField id="studentId" label="Student ID *" error={touched.studentId ? errors.studentId : undefined} valid={!!touched.studentId && !errors.studentId} hint="Example: 23-51234-1">
                <input id="studentId" name="studentId" type="text" placeholder="XX-XXXXX-X" value={values.studentId} onChange={handleTextChange("studentId")} onBlur={() => setTouched((current) => ({ ...current, studentId: true }))} className={fieldClass("studentId")} />
              </FormField>

              <FormField id="email" label="AIUB Email *" error={touched.email ? errors.email : undefined} valid={!!touched.email && !errors.email}>
                <input id="email" name="email" type="email" autoComplete="email" placeholder="name@student.aiub.edu" value={values.email} onChange={handleTextChange("email")} onBlur={() => setTouched((current) => ({ ...current, email: true }))} className={fieldClass("email")} />
              </FormField>

              <FormField id="mobile" label="Mobile *" error={touched.mobile ? errors.mobile : undefined} valid={!!touched.mobile && !errors.mobile} hint="11 digits, starting from 013 to 019">
                <input id="mobile" name="mobile" type="tel" inputMode="numeric" autoComplete="tel" placeholder="01XXXXXXXXX" value={values.mobile} onChange={handleTextChange("mobile")} onBlur={() => setTouched((current) => ({ ...current, mobile: true }))} className={fieldClass("mobile")} />
              </FormField>

              <FormField id="route" label="Route *" error={touched.route ? errors.route : undefined} valid={!!touched.route && !errors.route}>
                <select id="route" name="route" value={values.route} onChange={handleTextChange("route")} onBlur={() => setTouched((current) => ({ ...current, route: true }))} className={fieldClass("route")}>
                  <option value="">Select your bus route</option>
                  {routes.map((route) => <option key={route} value={route}>{route}</option>)}
                </select>
              </FormField>

              <FormField id="pickup-7" label="Pickup Slot *" error={touched.pickupSlot ? errors.pickupSlot : undefined} valid={!!touched.pickupSlot && !errors.pickupSlot}>
                <div className="grid grid-cols-1 gap-2 sm:grid-cols-3 md:grid-cols-1 lg:grid-cols-3">
                  {pickupSlots.map((slot) => (
                    <label key={slot} className={values.pickupSlot === slot ? "flex cursor-pointer items-center gap-2 rounded-xl border border-blue-400 bg-blue-50 px-3 py-3 text-sm font-semibold text-blue-800" : "flex cursor-pointer items-center gap-2 rounded-xl border border-slate-200 px-3 py-3 text-sm font-medium text-slate-700 transition hover:border-slate-400"}>
                      <input id={slot === "7:00 AM" ? "pickup-7" : undefined} type="radio" name="pickupSlot" value={slot} checked={values.pickupSlot === slot} onChange={() => updateField("pickupSlot", slot)} onBlur={() => setTouched((current) => ({ ...current, pickupSlot: true }))} className="h-4 w-4 accent-blue-700" />
                      {slot}
                    </label>
                  ))}
                </div>
              </FormField>

              <FormField id="months" label="Months *" error={touched.months ? errors.months : undefined} valid={!!touched.months && !errors.months} hint="Choose a whole number from 1 to 6">
                <input id="months" name="months" type="number" min="1" max="6" step="1" placeholder="e.g. 3" value={values.months} onChange={handleTextChange("months")} onBlur={() => setTouched((current) => ({ ...current, months: true }))} className={fieldClass("months")} />
              </FormField>

              <FormField id="password" label="Password *" error={touched.password ? errors.password : undefined} valid={!!touched.password && !errors.password} hint="At least 8 characters, 1 uppercase letter and 1 digit">
                <div className="relative">
                  <input id="password" name="password" type={showPassword ? "text" : "password"} autoComplete="new-password" placeholder="Create a password" value={values.password} onChange={handleTextChange("password")} onBlur={() => setTouched((current) => ({ ...current, password: true }))} className={passwordFieldClass("password")} />
                  <button type="button" onClick={() => setShowPassword((current) => !current)} aria-label={showPassword ? "Hide password" : "Show password"} className="absolute right-3 top-1/2 -translate-y-1/2 rounded-md p-1 text-slate-500 hover:text-slate-800">
                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
                <StrengthMeter password={values.password} />
              </FormField>

              <FormField id="confirmPassword" label="Confirm Password *" error={touched.confirmPassword ? errors.confirmPassword : undefined} valid={!!touched.confirmPassword && !errors.confirmPassword}>
                <div className="relative">
                  <input id="confirmPassword" name="confirmPassword" type={showConfirmPassword ? "text" : "password"} autoComplete="new-password" placeholder="Re-enter your password" value={values.confirmPassword} onChange={handleTextChange("confirmPassword")} onBlur={() => setTouched((current) => ({ ...current, confirmPassword: true }))} className={passwordFieldClass("confirmPassword")} />
                  <button type="button" onClick={() => setShowConfirmPassword((current) => !current)} aria-label={showConfirmPassword ? "Hide confirm password" : "Show confirm password"} className="absolute right-3 top-1/2 -translate-y-1/2 rounded-md p-1 text-slate-500 hover:text-slate-800">
                    {showConfirmPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
              </FormField>

              <div className="md:col-span-2">
                <FormField id="terms" label="Transport Rules *" error={touched.terms ? errors.terms : undefined} valid={!!touched.terms && !errors.terms}>
                  <label className="flex cursor-pointer items-start gap-3 rounded-xl border border-slate-200 bg-slate-50 p-4 text-sm leading-6 text-slate-700">
                    <input id="terms" name="terms" type="checkbox" checked={values.terms} onChange={(event) => updateField("terms", event.target.checked)} onBlur={() => setTouched((current) => ({ ...current, terms: true }))} className="mt-1 h-4 w-4 shrink-0 accent-blue-700" />
                    <span>I have read and agree to follow the AIUB transport rules and pickup schedule.</span>
                  </label>
                </FormField>
              </div>
            </div>

            <div className="mt-7 border-t border-slate-100 pt-6">
              {errorCount > 0 ? (
                <p className="mb-4 rounded-lg border border-red-100 bg-red-50 px-4 py-3 text-sm font-semibold text-red-700" role="status">
                  {errorCount} {errorCount === 1 ? "field needs" : "fields need"} attention
                </p>
              ) : null}
              <div className="flex flex-col-reverse gap-3 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-xs leading-5 text-slate-500">Your information will be used for this transport pass application.</p>
                <button type="submit" disabled={hasErrors} className={hasErrors ? "w-full cursor-not-allowed rounded-xl bg-slate-300 px-8 py-3.5 text-sm font-bold text-slate-500 sm:w-auto" : "w-full rounded-xl bg-blue-700 px-8 py-3.5 text-sm font-bold text-white shadow-lg shadow-blue-700/20 transition hover:bg-blue-800 focus:outline-none focus:ring-4 focus:ring-blue-200 sm:w-auto"}>
                  Apply for Transport Pass
                </button>
              </div>
            </div>
          </form>
        </div>
        <p className="mt-5 text-center text-xs text-slate-400">AIUB Transport Pass System · Student Services</p>
      </div>
    </main>
  );
}
