"use client";

import {useTranslations} from "next-intl";

export default function Page() {
    const t = useTranslations('Content');
    return (
        <div>
            <h2>{t("title")}</h2>
            <p>{t("body")}</p>
        </div>
    );
}