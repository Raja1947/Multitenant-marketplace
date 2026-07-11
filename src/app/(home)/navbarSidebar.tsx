import { ScrollArea } from '@/components/ui/scroll-area';
import { Sheet, SheetContent, SheetHeader, SheetTitle } from '@/components/ui/sheet';
import Link from 'next/link';
import React from 'react'

interface NavbarItem {
    href: string;
    children: React.ReactNode
}

interface Props {
    items: NavbarItem[];
    open: boolean;
    onOpenChange: (open: boolean) => void;
}

// Mobile navigation drawer — slide-out sidebar shown on small screens
const navbarSidebar = (props: Props) => {
    return (
        <Sheet open={props.open} onOpenChange={props.onOpenChange}>
            <SheetContent
                side="left"
                className="p-0 transition-none"
            >
                {/* Sidebar header with the "Menu" title */}
                <SheetHeader className='p-4 border-b'>
                    <div className='flex items-center'>
                        <SheetTitle>Menu</SheetTitle>
                    </div>
                </SheetHeader>
                <ScrollArea className="flex flex-col overflow-y-auto h-full pb-2">
                    {/* Page links (Home, About, Features, Pricing, Contact) */}
                    {props.items.map((item) => (
                        <Link key={item.href} href={item.href}
                            className='w-full text-left p-4 hover:bg-black hover:text-white flex items-center font-medium'
                            onClick={() => props.onOpenChange(false)}
                        >
                            {item.children}
                        </Link>
                    ))}
                    {/* Auth links — Sign in / Start Selling */}
                    <div className='border-t'>
                        <Link href="/login" className='w-full text-left p-4 hover:bg-black hover:text-white flex items-center font-medium'
                            onClick={() => props.onOpenChange(false)}
                        >
                            Sign in
                        </Link>
                        <Link href="/sign-up" className='w-full text-left p-4 hover:bg-black hover:text-white flex items-center font-medium'
                            onClick={() => props.onOpenChange(false)}
                        >
                            Start Selling
                        </Link>
                    </div>
                </ScrollArea>
            </SheetContent>
        </Sheet>
    )
}

export default navbarSidebar