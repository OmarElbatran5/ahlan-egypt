import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  onSnapshot,
  query,
  serverTimestamp,
  updateDoc,
  type Unsubscribe,
} from "firebase/firestore";
import { app, db } from "./firebaseClient";

export type BookingStatus = "booked" | "modified" | "cancelled";

export interface FirestoreBookingInput {
  reference: string;
  tourSlug: string;
  tourTitle: string;
  region: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  customerWhatsapp?: string;
  tripDate: string;
  guests: number;
  totalPrice: number;
  status?: BookingStatus;
  source?: "web" | "mobile";
  emailSent?: boolean;
  emailStatusNote?: string;
}

export interface FirestoreBookingRecord extends FirestoreBookingInput {
  id: string;
  status: BookingStatus;
  createdAtMs: number;
}

const BOOKINGS_COLLECTION = "bookings";

export async function createBookingInFirestore(
  input: FirestoreBookingInput
): Promise<string> {
  const isMobile =
    typeof navigator !== "undefined" &&
    /Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent);

  const nowMs = Date.now();
  const payload = {
    ...input,
    status: input.status ?? "booked",
    source: input.source ?? (isMobile ? "mobile" : "web"),
    emailSent: input.emailSent ?? false,
    emailStatusNote: input.emailStatusNote ?? "Saved to Firestore",
    createdAt: serverTimestamp(),
    createdAtMs: nowMs,
  };

  console.info("[Firestore] Writing booking", {
    projectId: app.options.projectId,
    collection: BOOKINGS_COLLECTION,
    reference: input.reference,
  });

  const docRef = await addDoc(collection(db, BOOKINGS_COLLECTION), payload);
  console.info("[Firestore] Booking saved with id:", docRef.id);
  return docRef.id;
}

export function subscribeToBookings(
  onData: (bookings: FirestoreBookingRecord[]) => void,
  onError?: (error: Error) => void
): Unsubscribe {
  const q = query(collection(db, BOOKINGS_COLLECTION));

  console.info("[Firestore] Subscribing to bookings", {
    projectId: app.options.projectId,
  });

  return onSnapshot(
    q,
    { includeMetadataChanges: true },
    (snapshot) => {
      const rows: FirestoreBookingRecord[] = snapshot.docs
        .map((d) => {
          const data = d.data() as Record<string, unknown>;
          return {
            id: d.id,
            reference: String(data.reference ?? d.id),
            tourSlug: String(data.tourSlug ?? ""),
            tourTitle: String(data.tourTitle ?? ""),
            region: String(data.region ?? ""),
            customerName: String(data.customerName ?? "Guest"),
            customerEmail: String(data.customerEmail ?? ""),
            customerPhone: String(data.customerPhone ?? ""),
            customerWhatsapp: String(data.customerWhatsapp ?? ""),
            tripDate: String(data.tripDate ?? ""),
            guests: Number(data.guests ?? 1),
            totalPrice: Number(data.totalPrice ?? 0),
            status: (data.status as BookingStatus) ?? "booked",
            source: (data.source as "web" | "mobile") ?? "web",
            emailSent: Boolean(data.emailSent ?? false),
            emailStatusNote: String(data.emailStatusNote ?? ""),
            createdAtMs: Number(data.createdAtMs ?? 0),
          };
        })
        .sort((a, b) => b.createdAtMs - a.createdAtMs);
      onData(rows);
    },
    (err) => {
      console.error("[Firestore] onSnapshot error:", err);
      onError?.(err);
    }
  );
}

export async function updateBookingStatusInFirestore(
  id: string,
  status: BookingStatus
): Promise<void> {
  await updateDoc(doc(db, BOOKINGS_COLLECTION, id), {
    status,
    updatedAt: serverTimestamp(),
  });
}

export async function deleteBookingFromFirestore(id: string): Promise<void> {
  await deleteDoc(doc(db, BOOKINGS_COLLECTION, id));
}