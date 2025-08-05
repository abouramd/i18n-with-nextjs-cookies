"use client";

import { Button } from "@/components/ui/button";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { useLocale } from "next-intl";
import { useRouter } from "next/navigation";
import React from "react";


import {Drawer, DrawerTrigger, DrawerContent, DrawerClose, DrawerTitle} from "@/components/ui/drawer"
import {CheckIcon, ChevronDownIcon, GlobeIcon, XIcon} from "lucide-react";

export function LocaleSwitcher() {
    const currentLocale = useLocale()
    const locales = [
        {
            label: "English",
            value: "en",
        },
        {
            label: "French",
            value: "fr",
        },
        {
            label: "Spanish",
            value: "es",
        }
    ];
    const router = useRouter();

    function handleLocaleChange(newLocale: string): void {
        document.cookie = `lang=${newLocale}; path=/; max-age=31536000; SameSite=Lax`;
        router.refresh();
    }


    return (
        <React.Fragment>
            <div className="hidden sm:block">
                <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                        <Button variant="outline" className="flex items-center gap-2">
                            <GlobeIcon className="h-5 w-5" />
                            <span>{
                                locales.find((item) => item.value === currentLocale)?.label ?? "English"
                            }</span>
                            <ChevronDownIcon className="h-4 w-4" />
                        </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end" className="w-48">
                        {
                            locales.map((item, key) => {
                                return (
                                    <DropdownMenuItem className="flex items-center justify-between" key={key} onClick={() => handleLocaleChange(item.value)} >
                                        <span>{item.label}</span>
                                        {item.value === currentLocale && <CheckIcon className="h-5 w-5" />}
                                    </DropdownMenuItem>
                                );
                            })
                        }
                    </DropdownMenuContent>
                </DropdownMenu>
            </div>
            <Drawer>
                <DrawerTrigger asChild>
                    <Button variant="outline" className="flex items-center gap-2">
                        <GlobeIcon className="h-5 w-5" />
                        <span>{
                            locales.find((item) => item.value === currentLocale)?.label ?? "English"
                        }</span>
                        <ChevronDownIcon className="h-4 w-4" />
                    </Button>
                </DrawerTrigger>
                <DrawerContent>
                    <div className="grid gap-4 p-4">
                        <DrawerTitle>
                            <div className="flex items-center justify-between">
                                <h3 className="text-lg font-medium">Select Language</h3>
                                <DrawerClose asChild>
                                    <Button variant="ghost" size="icon" className="h-8 w-8">
                                        <XIcon className="h-5 w-5" />
                                    </Button>
                                </DrawerClose>
                            </div>
                        </DrawerTitle>
                        <div className="grid gap-2">
                            {
                                locales.map((item, key) => {
                                    return (
                                        <Button variant="ghost" className="justify-start gap-2"key={key} onClick={() => handleLocaleChange(item.value)} >
                                            <GlobeIcon className="h-5 w-5" />
                                            <span>{item.label}</span>
                                            {item.value === currentLocale && <CheckIcon className="h-5 w-5" />}
                                        </Button>
                                    );
                                })
                            }
                        </div>
                    </div>
                </DrawerContent>
            </Drawer>
        </React.Fragment>
    )
}
