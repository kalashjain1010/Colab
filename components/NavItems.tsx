'use client'

import Link from "next/link";
import { usePathname } from "next/navigation";
import React from "react";

interface NavItemsLabel{
    label: string;
    href: string;
}
const NavItems: React.FC<NavItemsLabel> = ({
    label, href
}) => {
    const active = usePathname().split("/")[1] === label
    return (
        <Link
            href={href}
            aria-current={active ? "page" : undefined}
            className={`flex items-center justify-center px-3 hover:text-neutral-700 transition ${active ? 'font-semibold text-blue-800' : ''}`}
        >
            {label}
        </Link>
    )
}
export default NavItems
