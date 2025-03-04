import ConfigurationForm from "@app/components/forms/Configuration/ConfigurationProcessForm";
import { useRouter } from "next/router";
import React, { useEffect, useState } from "react";

export default function Detail() {
  const router = useRouter();
  const id = String(router.query?.id);
  const mode = String(router.query?.mode);

  return (
    <>
      {
        id && id !== "undefined" ? (
          <ConfigurationForm  />
      ) : (
        mode && mode === "ADD" &&
          <ConfigurationForm  />
      )}
    </>
  );
}
