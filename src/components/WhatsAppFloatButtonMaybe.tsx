"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";

import WhatsAppFloatButton from "@/components/WhatsAppFloatButton";
import { isLegalPagePath } from "@/lib/content/legal-page-paths";

export default function WhatsAppFloatButtonMaybe() {
  const pathname = usePathname();
  const [canShow, setCanShow] = useState(false);

  useEffect(() => {
    setCanShow(!isLegalPagePath(pathname));
  }, [pathname]);

  if (!canShow) {
    return null;
  }
  return <WhatsAppFloatButton />;
}