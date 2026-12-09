import { adminFetch } from "./adminFetch";
import { getMetaIdentifiers } from "@/lib/meta/identity";
import type {
  AdminBkashPayment,
  BkashPaymentStatus,
  BkashPendingOrder,
  RefundRequest,
} from "./bkash";
import { RefundOutcomeUnknownError } from "./bkash";

// Same shapes as the bKash API: the backend exposes one payment contract for every gateway.
export type SslcommerzPaymentStatus = BkashPaymentStatus;
export type AdminSslcommerzPayment = AdminBkashPayment & { riskHold?: boolean };

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL;

/** Ask the backend to start an SSLCOMMERZ session. The amount is priced server-side. */
export async function createSslcommerzPayment(
  order: BkashPendingOrder
): Promise<{ paymentID: string; gatewayUrl: string }> {
  const response = await fetch(`${API_BASE_URL}/sslcommerz/create-payment`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    credentials: "include",
    // Lets the backend attribute the Purchase it sends once the payment is confirmed.
    body: JSON.stringify({ orderId: order.orderId, sessionId: order.sessionId, meta: getMetaIdentifiers() }),
  });
  const body = await response.json().catch(() => null);
  if (!response.ok || !body?.success) {
    throw new Error(body?.message || "Unable to start online payment");
  }
  return body.data;
}

export async function getSslcommerzPaymentStatus(
  paymentID: string
): Promise<SslcommerzPaymentStatus> {
  const response = await fetch(
    `${API_BASE_URL}/sslcommerz/status/${encodeURIComponent(paymentID)}`,
    { cache: "no-store" }
  );
  const body = await response.json().catch(() => null);
  if (!response.ok || !body?.success) {
    throw new Error(body?.message || "Unable to load payment status");
  }
  return body.data;
}

export async function getAdminSslcommerzPayment(orderId: string): Promise<AdminSslcommerzPayment> {
  const response = await adminFetch(
    `/sslcommerz/admin/orders/${encodeURIComponent(orderId)}/payment`
  );
  const body = await response.json().catch(() => null);
  if (!response.ok || !body?.success) {
    throw new Error(body?.message || "Unable to load SSLCOMMERZ payment");
  }
  return body.data;
}

export async function refundSslcommerzPayment(
  request: RefundRequest
): Promise<{ refundTrxID: string; amount: number; fullyRefunded: boolean }> {
  const response = await adminFetch(`/sslcommerz/refund`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(request),
  });
  const body = await response.json().catch(() => null);
  if (body?.unknown) throw new RefundOutcomeUnknownError(body.message);
  if (!response.ok || !body?.success) {
    const detail = body?.errors?.[0]?.message;
    throw new Error(body?.message || detail || "Refund failed");
  }
  return body.data;
}
