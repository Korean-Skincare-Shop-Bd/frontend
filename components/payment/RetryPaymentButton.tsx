"use client";

import { useEffect, useState } from "react";
import { Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  BkashPendingOrder,
  createBkashPayment,
  loadPendingBkashOrder,
} from "@/lib/api/bkash";
import { createSslcommerzPayment } from "@/lib/api/sslcommerz";

/** Re-creates the online payment (bKash or SSLCOMMERZ) for the order the customer just placed. */
export function RetryPaymentButton() {
  const [pending, setPending] = useState<BkashPendingOrder | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setPending(loadPendingBkashOrder());
  }, []);

  if (!pending) return null;

  const retry = async () => {
    setLoading(true);
    setError(null);
    try {
      window.location.href =
        pending.gateway === "sslcommerz"
          ? (await createSslcommerzPayment(pending)).gatewayUrl
          : (await createBkashPayment(pending)).bkashURL;
    } catch (e: any) {
      setError(e?.message || "Unable to start payment");
      setLoading(false);
    }
  };

  return (
    <div className="space-y-2">
      <Button onClick={retry} disabled={loading} className="w-full">
        {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
        Try payment again
      </Button>
      {error && <p className="text-sm text-destructive">{error}</p>}
    </div>
  );
}
