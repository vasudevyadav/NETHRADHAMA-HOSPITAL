"use client";

import { createContext, useContext, useEffect, useId, useRef, useState, type CSSProperties, type ReactNode } from "react";
import Link from "next/link";
import { ArrowButton } from "./arrow-button";
import { Eyebrow } from "./eyebrow";
import { outlineButtonClass } from "./outline-button";

export type Booking = { treatment?: string; location?: string; doctor?: string };
type DialogData = { title: string; content: ReactNode; variant?: "default" | "video" };
const InteractionContext = createContext<{
  open: (data: DialogData) => void;
  close: () => void;
  booking: Booking;
  selectBooking: (selection: Booking) => void;
} | null>(null);
export function useInteractions() {
  const context = useContext(InteractionContext);
  if (!context) throw new Error("HomeInteractions provider is required");
  return context;
}

export const textButtonClass = "inline p-0 border-0 bg-transparent text-inherit font-inherit text-left cursor-pointer [@media(hover:hover)]:hover:text-orange [@media(hover:hover)]:hover:underline [@media(hover:hover)]:hover:underline-offset-4";

export function HomeInteractions({ children }: { children: ReactNode }) {
  const [data, setData] = useState<DialogData | null>(null);
  const [booking, setBooking] = useState<Booking>({});
  const dialog = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  const lastTrigger = useRef<HTMLElement | null>(null);
  useEffect(() => {
    if (!data || !dialog.current) return;
    const element = dialog.current;
    if (!element.open) element.showModal();
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = previousOverflow; };
  }, [data]);
  function close() {
    const wasOpen = dialog.current?.open;
    dialog.current?.close();
    setData(null);
    if (wasOpen) lastTrigger.current?.focus();
  }
  return <InteractionContext.Provider value={{
    open: (value) => { if (!dialog.current?.open) lastTrigger.current = document.activeElement as HTMLElement; setData(value); },
    close, booking, selectBooking: (selection) => setBooking((current) => ({ ...current, ...selection })),
  }}>
    {children}
    <dialog
      ref={dialog}
      className={`fixed inset-0 m-auto border-0 rounded-[22px] shadow-[0_30px_100px_#001b4260] overscroll-contain backdrop:bg-[#03182bb3] backdrop:backdrop-blur-[5px] ${data?.variant === "video" ? "w-fit max-w-[calc(100vw-32px)] overflow-hidden bg-black p-0" : "w-[min(680px,calc(100vw-32px))] max-h-[min(85dvh,850px)] p-9.5 max-narrow:px-5.5 max-narrow:py-7.5 text-ink bg-white"}`}
      aria-labelledby={titleId}
      onCancel={(event) => { event.preventDefault(); close(); }}
      onClose={() => { setData(null); lastTrigger.current?.focus(); }}
      onClick={(event) => {
        if (event.target !== event.currentTarget) return;
        const bounds = event.currentTarget.getBoundingClientRect();
        if (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) close();
      }}
    >
      <button type="button" className={`absolute top-4 right-4 z-10 grid place-items-center w-9 h-9 border-0 rounded-full text-2xl [@media(hover:hover)]:hover:bg-navy [@media(hover:hover)]:hover:text-white ${data?.variant === "video" ? "bg-white/90 text-navy shadow-[0_4px_14px_#0006]" : "bg-ice text-navy"}`} aria-label="Close dialog" onClick={close}>×</button>
      <h2 id={titleId} className={data?.variant === "video" ? "sr-only" : "text-[clamp(25px,3vw,34px)] pr-7"}>{data?.title}</h2>
      {data?.variant === "video" ? data.content : <div className="[&_p]:text-base [&_p]:text-[#526579]">{data?.content}</div>}
    </dialog>
  </InteractionContext.Provider>;
}

export function ContactLinks() {
  return <div className="flex flex-wrap gap-3 mt-6">
    <ArrowButton compact href="tel:+918026088000">Call 080 2608 8000</ArrowButton>
    <a className={outlineButtonClass} href="mailto:care@nethradhama.org">Email the care team</a>
  </div>;
}

export function InfoButton({ title, children, content, className = textButtonClass, variant }: { title: string; children: ReactNode; content: ReactNode; className?: string; variant?: DialogData["variant"] }) {
  const { open } = useInteractions();
  return <button type="button" className={className} onClick={() => open({ title, content, variant })}>{children}</button>;
}

export function ContactButton({ title = "Contact Nethradhama", children, className }: { title?: string; children: ReactNode; className?: string }) {
  return <InfoButton title={title} className={className} content={<><p>Contact the hospital team for {title.toLowerCase().replace("contact nethradhama", "appointments and enquiries")}.</p><ContactLinks /></>}>{children}</InfoButton>;
}

export function BookingLink({ children, className, style, treatment, location, doctor }: Booking & { children: ReactNode; className?: string; style?: CSSProperties }) {
  const { selectBooking, close } = useInteractions();
  return <Link className={className} style={style} href="/#appointment" onClick={() => { selectBooking({ ...(treatment ? { treatment } : {}), ...(location ? { location } : {}), ...(doctor ? { doctor } : {}) }); close(); }}>{children}</Link>;
}

export function AppDetailsButton({ children, className, platform }: { children: ReactNode; className?: string; platform?: string }) {
  return <InfoButton className={className} title={platform ? `${platform} download` : "The Nethradhama app"} content={<><p>The app preview includes appointment booking, reports and video consultations.</p><p>{platform ? `The ${platform} download link has not been provided yet.` : "App download links are not available yet."} Contact the care team for app access.</p><ContactLinks /></>}>{children}</InfoButton>;
}

export function InsuranceButton({ children, className }: { children: ReactNode; className?: string }) {
  return <InfoButton title="Insurance & cashless support" className={className} content={<><p>Check eligibility and required documentation with the hospital before your appointment.</p><p>The insurer list and cashless approval details are not available on this page. Contact the care team with your policy details to confirm coverage.</p><ContactLinks /></>}>{children}</InfoButton>;
}

export function ArticleButton({ title, children, className }: { title: string; children: ReactNode; className?: string }) {
  return <InfoButton title={title} className={className} content={<><Eyebrow dash={false}>Article preview</Eyebrow><p>This page currently includes the article heading and preview only. The full article has not been added yet.</p><p>For questions about your eye care or appointment, contact the hospital team.</p><ContactLinks /></>}>{children}</InfoButton>;
}

export function PolicyButton({ policy, className }: { policy: "Privacy" | "Terms"; className?: string }) {
  return <InfoButton title={policy === "Privacy" ? "Privacy policy" : "Terms of use"} className={className} content={<><p>The hospital&apos;s {policy === "Privacy" ? "privacy policy" : "terms of use"} has not been supplied for this prototype.</p><p>The appointment enquiry form does not submit a booking to a server. Email and telephone actions open your device&apos;s corresponding app.</p><ContactLinks /></>}>{policy}</InfoButton>;
}

export function DetailDirectory({ children }: { children: ReactNode }) {
  return <div className="grid gap-4.5">{children}</div>;
}
export function DetailArticle({ title, children }: { title: string; children: ReactNode }) {
  return <article className="p-5 border border-[#dbe3ed] rounded-2xl"><h3 className="text-xl mb-2">{title}</h3>{children}</article>;
}
