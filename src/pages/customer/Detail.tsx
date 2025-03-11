import CustomerForm from "@app/components/forms/Customer/CustomerForm";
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
          <CustomerForm />
      ) : (
        mode && mode === "ADD" &&
          <CustomerForm />
      )}
    </>
  );
}
