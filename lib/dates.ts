const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
const pad = (n: number) => String(n).padStart(2, "0");
const h12 = (d: Date) => d.getHours() % 12 || 12;
const ampm = (d: Date) => (d.getHours() < 12 ? "AM" : "PM");

/** "Dec 18, 9:30 AM" */
export const fmtShort = (d: Date) => `${MONTHS[d.getMonth()].slice(0, 3)} ${d.getDate()}, ${h12(d)}:${pad(d.getMinutes())} ${ampm(d)}`;
/** "18/12/2026 09:30 AM" */
export const fmtField = (d: Date) => `${pad(d.getDate())}/${pad(d.getMonth() + 1)}/${d.getFullYear()} ${pad(h12(d))}:${pad(d.getMinutes())} ${ampm(d)}`;
/** "December 18, 2026 at 9:30 AM" */
export const fmtLong = (d: Date) => `${MONTHS[d.getMonth()]} ${d.getDate()}, ${d.getFullYear()} at ${h12(d)}:${pad(d.getMinutes())} ${ampm(d)}`;
/** value for <input type="datetime-local"> */
export const toLocalInput = (d: Date) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`;
export const fromLocalInput = (s: string) => (s ? new Date(s) : null);
