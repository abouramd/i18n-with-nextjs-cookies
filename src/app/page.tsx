"use client";

import {useTranslations} from 'next-intl';
import {LocaleSwitcher} from "@/components/locale-switcher";
import Link from "next/link";

export default function HomePage() {
  const t = useTranslations('HomePage');
  return (
      <div className="flex flex-col items-center justify-center bg-white dark:bg-gray-800">
        <h1>{t('title')}</h1>
          <Link href={'/server-side'}>Server side component</Link>
          <Link href={'/client-side'}>Client side component</Link>
      </div>
  );
}
