"use client";
import { createContext, useContext, useState, type ReactNode } from "react";

type Ctx = {
  pickupDate: Date | null;
  setPickupDate: (d: Date | null) => void;
  returnDate: Date | null;
  setReturnDate: (d: Date | null) => void;
  phoneNumber: string;
  setPhoneNumber: (s: string) => void;
  selectedCarId: number | null;
  setSelectedCarId: (id: number | null) => void;
};
const BookingCtx = createContext<Ctx | null>(null);

/** Keeps what was typed in the home page booking bar when moving on to the booking form. */
export function BookingProvider({ children }: { children: ReactNode }) {
  const [pickupDate, setPickupDate] = useState<Date | null>(null);
  const [returnDate, setReturnDate] = useState<Date | null>(null);
  const [phoneNumber, setPhoneNumber] = useState("");
  const [selectedCarId, setSelectedCarId] = useState<number | null>(null);
  return (
    <BookingCtx.Provider value={{ pickupDate, setPickupDate, returnDate, setReturnDate, phoneNumber, setPhoneNumber, selectedCarId, setSelectedCarId }}>
      {children}
    </BookingCtx.Provider>
  );
}
export function useBooking() {
  const c = useContext(BookingCtx);
  if (!c) throw new Error("useBooking outside BookingProvider");
  return c;
}
