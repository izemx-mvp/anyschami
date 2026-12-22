import { useEffect, useState } from "react";

import { getOpenStatus, type OpenStatus } from "@/config/site";

/**
 * Live "open / closed" status in Africa/Casablanca time.
 * Returns null during SSR and the first client render to avoid hydration mismatches.
 */
export function useOpenStatus(): OpenStatus | null {
  const [status, setStatus] = useState<OpenStatus | null>(null);

  useEffect(() => {
    const update = () => setStatus(getOpenStatus());
    update();
    const id = window.setInterval(update, 30_000);
    return () => window.clearInterval(id);
  }, []);

  return status;
}
