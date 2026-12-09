"use client";

import { createContext, useContext, type ReactNode } from "react";

export interface PaymentFlags {
  bkash: boolean;
  sslcommerz: boolean;
}

const PaymentFlagsContext = createContext<PaymentFlags>({ bkash: false, sslcommerz: false });

// Must be a component function: a server component can't render a bare
// Context.Provider object imported from a client module (React error #306).
export function PaymentFlagsProvider({
  value,
  children,
}: {
  value: PaymentFlags;
  children: ReactNode;
}) {
  return <PaymentFlagsContext.Provider value={value}>{children}</PaymentFlagsContext.Provider>;
}

export const usePaymentFlags = () => useContext(PaymentFlagsContext);
