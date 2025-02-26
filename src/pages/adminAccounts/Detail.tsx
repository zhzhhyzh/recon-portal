import AdminAccountsForm from "@app/components/forms/AdminAccount/AdminAccountForm";
import { useRouter } from "next/router";
import React, { useEffect, useState } from "react";
import { serverSideTranslations } from "next-i18next/serverSideTranslations";
import nextI18NextConfig from "../../../next-i18next.config.js";
// this code must include on every page level in order u can access to the locale
export async function getServerSideProps(context: any) {
  return {
    props: {
      ...(await serverSideTranslations(
        context.locale!,
        [
          "app", //must include on every page level
          "menu", //must include on every page level
          "administration",
        ],
        nextI18NextConfig
      )),
    },
  };
}

export default function Detail() {
  const router = useRouter();
  const id = String(router.query?.id);
  const mode = String(router.query?.mode);

  return (
    <>
      {id && id !== "undefined" ? (
        <AdminAccountsForm id={id} mode={mode} />
      ) : (
        mode && mode === "ADD" && <AdminAccountsForm id={null} mode={mode} />
      )}
    </>
  );
}
