import React from "react";
import { useEffect } from "react";
import { useRouter } from "next/router";

export default function Error() {
  const router = useRouter();

  useEffect(() => {
    router.replace("/reels");
  }, []);

  return null;
};