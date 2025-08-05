import {getTranslations} from "next-intl/server";

export default async function Page() {
    const t = await getTranslations('Content');
    return (
        <div>
            <h2>{t("title")}</h2>
            <p>{t("body")}</p>
        </div>
    );
}