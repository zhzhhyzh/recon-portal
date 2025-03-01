import { useRouter } from "next/router";
import React, { useEffect, useState } from "react";

import InboxForm from "@app/components/forms/Inbox/InboxForm";

export default function Detail() {
  const router = useRouter();
  const id = String(router.query?.id);
  const mode = String(router.query?.mode);

  return (
    <>
      {id && id !== "undefined" ? (
        <InboxForm id={id} mode={mode} />
      ) : (
        mode && mode === "ADD" &&
          <InboxForm id={null} mode={mode} />
      )}
    </>
  );
}
