import { useEffect, useRef, useState, type FormEvent } from "react";

const iso = (d: Date) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;

/* Date fields that open the resort's booking page: tomorrow, two nights, unless the guest picks otherwise. */
export function useStay() {
  const inRef = useRef<HTMLInputElement>(null);
  const outRef = useRef<HTMLInputElement>(null);
  const [err, setErr] = useState("");

  useEffect(() => {
    const a = inRef.current!, b = outRef.current!;
    const d = new Date();
    a.min = iso(d);
    d.setDate(d.getDate() + 1);
    b.min = iso(d);
    if (!a.value) a.value = iso(d);
    d.setDate(d.getDate() + 2);
    if (!b.value) b.value = iso(d);
  }, []);

  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const a = String(f.get("checkin")), b = String(f.get("checkout"));
    if (!a) { setErr("Choose a check-in date."); inRef.current?.focus(); return; }
    if (!b || b <= a) { setErr("Choose a check-out date after your check-in."); outRef.current?.focus(); return; }
    setErr("");
    window.open(
      `https://wapadiumesidemen.backhotelite.com/en/bookcore/availability/wapadiumesidemen/${a}/${b}/${f.get("adults") ?? 2}/0/?cp=direct`,
      "_blank", "noopener"
    );
  };
  return { inRef, outRef, err, clear: () => setErr(""), submit };
}
