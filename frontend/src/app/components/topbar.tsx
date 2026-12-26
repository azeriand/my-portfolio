'use client'
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Card } from 'azeriand-library';
import { navItems, site } from '../../data/site';
import AvatarImage from './avatarImage';
import LinkButton from './linkButton';

/** Desktop navigation. Contact links live in the sidebar, which is always visible at this width. */
export default function Topbar() {
    const pathname = usePathname();
    const isCurrent = (href: string) => pathname === href || pathname.startsWith(`${href}/`);
    return (
        <Card as='nav' aria-label='Primary' appearance='mate' noPadding color='red' intensity={200} className='flex items-center gap-x-4 xl:gap-x-8 py-2 px-5 rounded-xl'>
            <Link href='/' aria-label={`${site.name} - home`} className='rounded-xl'><AvatarImage src='/avatar.jpg'/></Link>
            <ul className='flex gap-2 items-center'>
                {navItems.map(({ label, href }) => (
                    <li key={href}>
                        <LinkButton href={href} label={label} appearance='ghost' color='red' intensity={600} current={isCurrent(href)}/>
                    </li>
                ))}
            </ul>
        </Card>
    )
}
