"use client"

import * as React from "react"

const MOBILE_BREAKPOINT = 768

export function useIsMobile() {
  const [isMobile, setIsMobile] = React.useState(false)
  const [hasMounted, setHasMounted] = React.useState(false);

  React.useEffect(() => {
    setHasMounted(true);
    function checkDevice() {
      setIsMobile(window.innerWidth < MOBILE_BREAKPOINT)
    }
    
    if (typeof window !== 'undefined') {
        checkDevice()
        window.addEventListener("resize", checkDevice)
        return () => window.removeEventListener("resize", checkDevice)
    }
  }, [])

  return hasMounted ? isMobile : false;
}
