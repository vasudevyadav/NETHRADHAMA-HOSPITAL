"use client";
import { demoProfiles } from "@/data/demo-booking";
import styles from "./appointment.module.css";
import Image from "next/image";
import { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import {
  ArrowRightIcon,
  CheckIcon,
  MapPinIcon,
  ClockIcon,
  CreditCardIcon,
  UserGroupIcon,
  EnvelopeIcon,
  DevicePhoneMobileIcon,
  PhoneIcon,
  CalendarDaysIcon,
  UserIcon,
} from "@heroicons/react/24/outline";

const preview = process.env.NEXT_PUBLIC_BOOKING_MODE !== "live";

type Profile = {
  id: string;
  doctor: string;
  branch: string;
  specialty: string;
  amount: number;
  slots: { date: string; time: string; blocked?: boolean }[];
};
type Order = { orderId: string; key: string; amount: number };
type Receipt = {
  razorpay_payment_id: string;
  razorpay_signature: string;
  razorpay_order_id: string;
};
async function checkout(order: Order) {
  const browser = window as Window & {
    Razorpay?: new (options: object) => { open(): void };
  };
  if (!browser.Razorpay)
    await new Promise<void>((resolve, reject) => {
      const script = document.createElement("script");
      script.src = "https://checkout.razorpay.com/v1/checkout.js";
      script.onload = () => resolve();
      script.onerror = reject;
      document.head.append(script);
    });
  return new Promise<Receipt>((resolve, reject) => {
    const Razorpay = browser.Razorpay!;
    new Razorpay({
      key: order.key,
      order_id: order.orderId,
      amount: order.amount,
      currency: "INR",
      name: "Nethradhama",
      handler: resolve,
      modal: { ondismiss: () => reject(Error("cancel")) },
    }).open();
  });
}
const field =
  "block w-full min-w-0 rounded-xl border border-[#dae2ed] bg-[#f8fafc] px-3.5 h-12 text-base font-normal text-navy outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100";
const chip =
  "rounded-full px-3 py-2.5 max-narrow:text-xs text-sm font-normal transition hover:bg-blue-100 aria-pressed:bg-[#253e90] aria-pressed:text-white";
const unique = (values: string[]) => Array.from(new Set(values));
const formatDay = (day: string) =>
  new Date(day + "T12:00:00").toLocaleDateString("en-IN", {
    weekday: "short",
    day: "numeric",
    month: "short",
  });

const portraits: Record<string, string> = {
  "Prof. Dr. Sri Ganesh": "/images/about/chairman-portrait.webp",
  "Dr. Supriya Sriganesh": "/reference/assets/doctors/supriya.jpg",
  "Dr. Sushmitha Sriganesh": "/reference/assets/doctors/sushmitha.jpg",
  "Dr. Namita C. Anagol": "/reference/assets/doctors/namita.jpg",
  "Dr. Suman Shree Ramaswamy": "/images/doctor-suman.webp",
};
function Portrait({ name }: { name: string }) {
  return portraits[name] ? (
    <Image
      src={portraits[name]}
      alt=""
      width={56}
      height={56}
      className="size-14 shrink-0 rounded-full bg-blue-50 object-cover object-top"
    />
  ) : (
    <UserIcon className="size-10 shrink-0" />
  );
}
function Panel({ restart }: { restart: () => void }) {
  const params = useSearchParams();
  const [doctor, setDoctor] = useState(params.get("doctor") || "");
  const [browsing, setBrowsing] = useState(false);
  const [callback, setCallback] = useState(params.get("callback") === "1");
  const [profiles, setProfiles] = useState<Profile[]>(() =>
    preview ? demoProfiles("", null) : [],
  );
  const [loading, setLoading] = useState(!preview);
  const [method, setMethod] = useState("UPI");
  const [step, setStep] = useState(0);
  const [patient, setPatient] = useState({
    name: "",
    phone: "",
    email: "",
    type: "New",
  });
  const [branch, setBranch] = useState(
    () => profiles.find((p) => p.branch === params.get("branch"))?.branch || "",
  );
  const [specialty, setSpecialty] = useState("");
  const [profile, setProfile] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState("");
  const [id, setId] = useState("");
  const [receipt, setReceipt] = useState<Receipt>();
  useEffect(() => {
    if (preview) return;
    const controller = new AbortController();
    fetch("/api/booking", {
      signal: controller.signal,
    })
      .then((r) => r.json())
      .then((data) => {
        if (controller.signal.aborted) return;
        if (data.preview) return;
        const rows: Profile[] = data.profiles || [];
        setProfiles(rows);
        const preferred = params.get("branch");
        if (preferred && rows.some((p) => p.branch === preferred))
          setBranch(preferred);
      })
      .catch(() => {})
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false);
      });
    return () => controller.abort();
  }, [params]);

  const directory = unique(profiles.map((p) => p.doctor)).map(
    (name) =>
      profiles.find(
        (p) => p.doctor === name && p.specialty === params.get("specialty"),
      ) || profiles.find((p) => p.doctor === name)!,
  );
  const selected = doctor
    ? directory.find((p) => p.doctor === doctor)
    : profiles.find((p) => p.id === profile);
  const available = doctor ? !!selected : profiles.length > 0;
  function chooseDoctor(name: string) {
    setBrowsing(false);
    setCallback(false);
    setDoctor(name);
    setStep(0);
    setDate("");
    setTime("");
    setError("");
    setId("");
    setProfile("");
    setBranch("");
    setSpecialty("");
  }
  const slots = selected?.slots.filter((s) => !s.blocked) || [];
  const steps = [
    "Patient details",
    ...(doctor ? [] : ["Appointment"]),
    "Date & time",
    doctor ? "Confirmation" : "Payment",
  ];
  const stage = steps[step];
  const last = step === steps.length - 1;
  const locked = busy || !!receipt;
  async function submit(eventTime: number) {
    if (preview) {
      if (callback || last) {
        setDone("DEMO-" + Math.round(eventTime).toString(36).toUpperCase());
      } else {
        setStep(step + 1);
      }
      return;
    }
    setBusy(true);
    setError("");
    const key = id || crypto.randomUUID();
    setId(key);
    async function post(action: string, extra: object = {}) {
      const response = await fetch("/api/booking", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action, id: key, ...extra }),
      });
      if (!response.ok) throw Error();
      const data = await response.json();
      if (!!data.preview !== preview) throw Error();
      return data;
    }
    let paid = receipt;
    try {
      if (step === 0) {
        let visit = { source: "Direct", landingPage: location.pathname };
        try {
          visit =
            JSON.parse(sessionStorage.getItem("visit") || "null") || visit;
        } catch {}
        await post(callback ? "callback" : "lead", { patient, visit, doctor });
        if (callback) {
          setDone("Callback requested");
          return;
        }
      }
      if (!last) {
        setStep(step + 1);
        return;
      }
      const selection = { profile: selected!.id, date, time };
      if (!doctor && !preview && !paid) {
        const order = await post("order", selection);
        if (order.amount !== selected!.amount) throw Error();
        paid = await checkout(order);
        setReceipt(paid);
      }
      const result = await post("confirm", { ...selection, payment: paid });
      setDone(result.reference || "Preview complete");
    } catch (e) {
      setError(
        paid
          ? "Confirmation pending. Retry verification without paying again. Payment ID " +
              paid.razorpay_payment_id
          : e instanceof Error && e.message === "cancel"
            ? "Payment cancelled. Your appointment is still pending."
            : "Unable to complete this step. Please retry or call us for assistance.",
      );
    } finally {
      setBusy(false);
    }
  }
  function picker(
    label: string,
    value: string,
    options: string[],
    change: (v: string) => void,
  ) {
    return (
      <label className="min-w-0">
        {label}
        <select
          required
          className={field + " mt-1.5"}
          value={value}
          onChange={(e) => change(e.target.value)}
        >
          <option value="">Select {label.toLowerCase()}</option>
          {options.map((o) => (
            <option key={o}>{o}</option>
          ))}
        </select>
      </label>
    );
  }
  const choices = profiles.filter(
    (p) => p.branch === branch && p.specialty === specialty,
  );
  const [heading, guidance] = browsing
    ? [
        "Meet our doctors",
        "Explore specialties and branch locations, then choose a doctor to see their schedule.",
      ]
    : callback
      ? [
          "Request a callback",
          "Need help choosing a specialist? Our care team can guide you through your options.",
        ]
      : step === 0
        ? [
            "Book an appointment",
            patient.type === "New"
              ? "Enter the details of the person visiting Nethradhama."
              : "Use the name and mobile number from your last visit.",
          ]
        : stage === "Appointment"
          ? [
              "Choose your specialist",
              "Select a branch first to see the specialties and doctors available there.",
            ]
          : stage === "Date & time"
            ? [
                "Plan your visit",
                "Choose a date to see available times. All times are shown in Indian Standard Time.",
              ]
            : [
                "Review your visit",
                doctor
                  ? "Check your doctor, branch and appointment time before you confirm."
                  : "Check your appointment details and consultation fee before continuing.",
              ];
  if (done) {
    const details = callback
      ? [
          { icon: PhoneIcon, label: "Mobile number", value: patient.phone },
          { icon: EnvelopeIcon, label: "Email address", value: patient.email },
        ]
      : [
          {
            icon: CalendarDaysIcon,
            label: "Visit date",
            value: formatDay(date),
          },
          { icon: ClockIcon, label: "Time", value: time + " IST" },
          { icon: MapPinIcon, label: "Branch", value: selected?.branch },
          ...(doctor
            ? [
                {
                  icon: PhoneIcon,
                  label: "Mobile number",
                  value: patient.phone,
                },
              ]
            : [
                {
                  icon: CreditCardIcon,
                  label: preview ? "Sample payment" : "Payment received",
                  value:
                    (preview ? method + " · " : "") +
                    "₹" +
                    selected!.amount / 100,
                },
              ]),
        ];
    return (
      <div className={styles.card} role="status" aria-atomic="true">
        <div className={styles.rail + " " + styles.success}>
          <span className={styles.tick}>
            <CheckIcon strokeWidth={2} />
          </span>
          <h2>Thank you, {patient.name.trim().split(/\s+/)[0]}!</h2>
          <p className={styles.guidance}>
            {preview
              ? callback
                ? "Your callback details are ready to review."
                : "Here’s a summary of your visit to " + selected?.branch + "."
              : callback
                ? "Our care team will call to arrange your visit."
                : "We look forward to seeing you at " + selected?.branch + "."}
          </p>
        </div>
        <div className={styles.body + " py-6"}>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="text-[clamp(21px,2vw,27px)] leading-tight tracking-tight">
              {callback
                ? preview
                  ? "Callback summary"
                  : "Callback request submitted"
                : preview
                  ? "Appointment summary"
                  : "Appointment confirmed"}
            </h3>
            {preview && (
              <span className="rounded-full bg-amber-50 px-3 py-1 text-xs text-amber-900">
                Preview
              </span>
            )}
          </div>
          <div className="my-5 overflow-hidden rounded-2xl border border-[#e1e8f3]">
            <div className="flex items-center gap-3 bg-[#f4f7fc] px-4 py-3">
              {callback ? (
                <span className="grid size-11 shrink-0 place-items-center rounded-full bg-white text-blue-900">
                  <PhoneIcon className="size-5" />
                </span>
              ) : (
                <Portrait name={selected!.doctor} />
              )}
              <div className="min-w-0 break-words">
                <p className="text-lg">
                  {callback ? patient.name : selected?.doctor}
                </p>
                <p className="text-sm text-slate-600">
                  {callback ? "Appointment assistance" : selected?.specialty}
                </p>
              </div>
            </div>
            <dl className="grid grid-cols-2 gap-x-3 gap-y-4 p-4 max-[420px]:grid-cols-1">
              {details.map(({ icon: Icon, label, value }) => (
                <div key={label} className="relative min-w-0 pl-7">
                  <dt className="text-xs text-slate-500">
                    <Icon className="absolute left-0 top-0.5 size-5 text-[#4663a6]" />
                    {label}
                  </dt>
                  <dd className="mt-0.5 break-words text-[15px]">{value}</dd>
                </div>
              ))}
            </dl>
          </div>
          {preview && (
            <p className={styles.notice}>
              {callback
                ? "This preview did not send a callback request."
                : doctor
                  ? "This preview did not reserve a time slot."
                  : "This preview did not reserve a time slot or charge you."}
            </p>
          )}
          <div className="flex flex-wrap items-center justify-between gap-4">
            {(!callback || preview) && (
              <p className="break-all text-sm text-slate-600">
                Reference{" "}
                <span className="ml-1 tracking-wide text-navy">{done}</span>
              </p>
            )}
            <button
              type="button"
              className={styles.next + " max-narrow:w-full"}
              onClick={restart}
            >
              {callback ? "Start again" : "Book another visit"}
              <ArrowRightIcon />
            </button>
          </div>
        </div>
      </div>
    );
  }
  return (
    <div className={styles.card}>
      <aside
        className={styles.rail}
        data-team={browsing || stage === "Appointment"}
        aria-live="polite"
      >
        <div className={styles.kicker}>
          {callback
            ? "Patient support"
            : browsing
              ? "Our specialists"
              : "Step " + (step + 1) + " of " + steps.length + " · " + stage}
        </div>
        <h2>{heading}</h2>
        <p className={styles.guidance}>{guidance}</p>
        {!callback && !browsing && (
          <ol className={styles.steps} aria-label="Booking progress">
            {steps.map((label, i) => (
              <li
                key={label}
                data-filled={i <= step}
                aria-current={i === step ? "step" : undefined}
              >
                <span className="sr-only">{label}</span>
              </li>
            ))}
          </ol>
        )}
      </aside>
      <div className={styles.body}>
        {!locked && (
          <div className={styles.tabs}>
            {["Book visit", "Callback"].map((label, i) => (
              <button
                key={label}
                aria-pressed={!browsing && callback === !!i}
                onClick={() => {
                  if (browsing || callback !== !!i || doctor) {
                    chooseDoctor("");
                    setCallback(!!i);
                    setStep(0);
                    setId("");
                    setError("");
                  }
                }}
              >
                {i ? <PhoneIcon /> : <CalendarDaysIcon />}
                {label}
              </button>
            ))}
            <button
              type="button"
              aria-pressed={browsing}
              onClick={() => {
                setBrowsing(true);
                setCallback(false);
              }}
            >
              <UserGroupIcon />
              Doctors
            </button>
          </div>
        )}
        {browsing ? (
          <div className="grid gap-3 narrow:grid-cols-2">
            {directory.map((p) => (
              <button
                key={p.doctor}
                type="button"
                onClick={() => chooseDoctor(p.doctor)}
                className="group flex min-w-0 items-center gap-3 rounded-2xl border border-slate-200 p-3 text-left transition hover:border-blue-300 hover:bg-blue-50/60"
              >
                <Portrait name={p.doctor} />
                <span className="min-w-0 flex-1">
                  <span className="block text-base leading-tight">
                    {p.doctor}
                  </span>
                  <span className="mt-1 block text-sm text-slate-600">
                    {p.specialty}
                  </span>
                  <span className="block text-xs text-[#354f99]">
                    {p.branch}
                  </span>
                </span>
                <ArrowRightIcon className="size-4 shrink-0 text-blue-800 transition-transform group-hover:translate-x-1" />
              </button>
            ))}
            {!directory.length && (
              <p role="status">
                {loading ? "Loading doctors…" : "No doctors available."}
              </p>
            )}
          </div>
        ) : (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (
                !busy &&
                !loading &&
                (callback || available) &&
                (stage !== "Date & time" || time)
              )
                void submit(e.timeStamp);
            }}
          >
            <fieldset disabled={busy} className="min-w-0">
              {callback ? (
                <p className="mt-4">
                  {preview
                    ? "Use sample details to preview a callback request."
                    : "Our care team will call to discuss your needs and arrange an appointment."}
                </p>
              ) : (
                <>
                  {(doctor || step >= 2) && (
                    <div className="mb-4 flex flex-wrap items-center justify-between gap-3 rounded-xl bg-blue-50 p-4 text-sm">
                      <div className="flex items-center gap-3">
                        <Portrait name={doctor || selected?.doctor || ""} />
                        <div>
                          <b>{doctor || selected?.doctor}</b>
                          <div>{selected?.specialty}</div>
                        </div>
                      </div>
                      <div>
                        {selected?.branch}{" "}
                        {doctor && !locked && (
                          <button
                            type="button"
                            className="ml-3 underline"
                            onClick={() => setBrowsing(true)}
                          >
                            Change doctor
                          </button>
                        )}
                      </div>
                    </div>
                  )}
                </>
              )}
              {step === 0 ? (
                <div
                  className={
                    "mt-4 grid gap-4 text-sm font-normal items-end " +
                    (callback ? "tablet:grid-cols-3" : "narrow:grid-cols-2 ")
                  }
                >
                  {!callback && (
                    <div>
                      Patient type
                      <div className="mt-1.5 flex h-12 rounded-xl bg-[#f0f4fa] p-1">
                        {["New", "Existing"].map((type) => (
                          <button
                            type="button"
                            key={type}
                            className="flex-1 rounded-lg text-[15px] text-slate-600 transition hover:text-navy aria-pressed:bg-white aria-pressed:text-[#243e95] aria-pressed:shadow-sm"
                            aria-pressed={type === patient.type}
                            onClick={() => setPatient({ ...patient, type })}
                          >
                            {type}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                  {(["name", "phone", "email"] as const).map((k, i) => (
                    <label key={k}>
                      {["Full name", "Mobile number", "Email address"][i]}
                      <span className="relative mt-1.5 block">
                        {[UserIcon, DevicePhoneMobileIcon, EnvelopeIcon].map(
                          (Icon, index) =>
                            index === i ? (
                              <Icon
                                key={index}
                                className="pointer-events-none absolute left-3.5 top-3.5 size-5 text-[#758ba9]"
                              />
                            ) : null,
                        )}
                        <input
                          required
                          className={
                            field + " pl-11 placeholder:text-[#7889a2]"
                          }
                          type={["text", "tel", "email"][i]}
                          autoComplete={["name", "tel", "email"][i]}
                          placeholder={
                            [
                              "Patient name",
                              "10-digit number",
                              "you@example.com",
                            ][i]
                          }
                          maxLength={i === 1 ? 10 : 120}
                          pattern={
                            i === 1
                              ? "[0-9]{10}"
                              : i === 0
                                ? ".*\\S.*"
                                : undefined
                          }
                          value={patient[k]}
                          onChange={(e) =>
                            setPatient({ ...patient, [k]: e.target.value })
                          }
                        />
                      </span>
                    </label>
                  ))}
                </div>
              ) : stage === "Appointment" ? (
                <div className="grid gap-4 text-sm font-normal tablet:grid-cols-3">
                  {picker(
                    "Branch",
                    branch,
                    unique(profiles.map((p) => p.branch)),
                    (v) => {
                      setBranch(v);
                      setSpecialty("");
                      setProfile("");
                      setDate("");
                      setTime("");
                    },
                  )}
                  {picker(
                    "Specialization",
                    specialty,
                    unique(
                      profiles
                        .filter((p) => p.branch === branch)
                        .map((p) => p.specialty),
                    ),
                    (v) => {
                      setSpecialty(v);
                      setProfile("");
                      setDate("");
                      setTime("");
                    },
                  )}
                  {picker(
                    "Doctor",
                    selected?.doctor || "",
                    choices.map((p) => p.doctor),
                    (v) => {
                      setProfile(choices.find((p) => p.doctor === v)?.id || "");
                      setDate("");
                      setTime("");
                    },
                  )}
                </div>
              ) : !last ? (
                <div>
                  <b className="flex items-center gap-2">
                    <CalendarDaysIcon className="size-5" />
                    Available dates
                  </b>
                  <div className="my-3 flex flex-wrap gap-2">
                    {unique(slots.map((s) => s.date)).map((d) => (
                      <button
                        type="button"
                        className={chip + " border border-slate-200"}
                        aria-pressed={date === d}
                        key={d}
                        onClick={() => {
                          setDate(d);
                          setTime("");
                        }}
                      >
                        {formatDay(d)}
                      </button>
                    ))}
                  </div>
                  {!slots.length && (
                    <p>No open slots. Please call us or request a callback.</p>
                  )}
                  {date && (
                    <>
                      <b>Available times (IST)</b>
                      <div className="mt-3 flex flex-wrap gap-2">
                        {slots
                          .filter((s) => s.date === date)
                          .map((s) => (
                            <button
                              key={s.time}
                              type="button"
                              className={chip + " border border-slate-200"}
                              aria-pressed={time === s.time}
                              onClick={() => setTime(s.time)}
                            >
                              {s.time}
                            </button>
                          ))}
                      </div>
                    </>
                  )}
                </div>
              ) : (
                <div className="flex flex-wrap justify-between gap-3">
                  <b>
                    {patient.name} · {patient.phone}
                  </b>
                  <span>
                    {formatDay(date)} · {time} IST
                  </span>
                  {!doctor && <b>Consultation · ₹{selected!.amount / 100}</b>}
                  {preview && !doctor && (
                    <div className="w-full rounded-2xl bg-slate-50 p-4">
                      <p className="mb-3 font-normal">
                        Choose a payment method
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {["UPI", "Card", "Net banking"].map((option) => (
                          <button
                            key={option}
                            type="button"
                            aria-pressed={method === option}
                            className={chip + " border border-slate-200"}
                            onClick={() => setMethod(option)}
                          >
                            {option}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}
              {error && (
                <p role="alert" className="mt-4 text-red-700">
                  {error}
                </p>
              )}
              {!loading && !callback && !available && (
                <p className="mt-4" role="status">
                  Online scheduling is unavailable. Please call or request a
                  callback.
                </p>
              )}
              <div className="mt-6 flex flex-wrap items-center justify-between gap-4 text-sm max-narrow:flex-col-reverse">
                <a
                  className="flex items-center gap-2 text-slate-600"
                  href="tel:+918026088000"
                >
                  <PhoneIcon className="size-4" />
                  080 2608 8000
                </a>
                {step === 0 && !preview && (
                  <span className="text-slate-600">
                    By continuing, you agree to be contacted about your visit.
                  </span>
                )}
                <div className="flex items-center gap-5 max-narrow:w-full">
                  {!!step && !receipt && (
                    <button
                      type="button"
                      onClick={() => {
                        setStep(step - 1);
                        setError("");
                      }}
                    >
                      ← Back
                    </button>
                  )}
                  <button
                    disabled={
                      loading ||
                      (!callback && !available) ||
                      (stage === "Date & time" && !time)
                    }
                    className={styles.next + " max-narrow:flex-1"}
                  >
                    {busy
                      ? "Please wait…"
                      : callback
                        ? "Request callback"
                        : !last
                          ? "Continue"
                          : receipt
                            ? "Retry verification"
                            : doctor
                              ? "Confirm visit"
                              : preview
                                ? "Preview payment"
                                : "Pay with Razorpay"}{" "}
                    <ArrowRightIcon />
                  </button>
                </div>
              </div>
            </fieldset>
          </form>
        )}
        {preview && (
          <p className="mt-3 text-xs text-slate-500 max-narrow:text-center">
            {browsing
              ? "Preview · Specialties and branch locations are illustrative."
              : callback
                ? "Preview · No callback request will be sent."
                : step === 0
                  ? "Preview · Use sample details. No appointment will be booked."
                  : "Preview · Availability and fees are illustrative. No payment will be taken."}
          </p>
        )}
      </div>
    </div>
  );
}
function Booking() {
  const params = useSearchParams();
  const [attempt, setAttempt] = useState(0);
  return (
    <Panel
      key={params.toString() + ":" + attempt}
      restart={() => setAttempt((n) => n + 1)}
    />
  );
}
export function Appointment() {
  return (
    <section id="appointment" className="relative z-2 mt-8 scroll-mt-24">
      <Suspense>
        <Booking />
      </Suspense>
    </section>
  );
}
