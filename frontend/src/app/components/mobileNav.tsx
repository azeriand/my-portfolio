'use client'
import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Card } from 'azeriand-library';
import AvatarImage from './avatarImage';
import { FaEnvelope, FaBars, FaXmark } from 'react-icons/fa6';
import { mailto, navItems, site } from '../../data/site';
import ContactLinks from './contactLinks';
import LinkButton from './linkButton';

const FOCUSABLE = 'a[href], button:not([disabled])';
// Skip anything hidden by a breakpoint (display: none has no offsetParent).
const visibleFocusables = (root: HTMLElement | null) =>
  Array.from(root?.querySelectorAll<HTMLElement>(FOCUSABLE) ?? []).filter((el) => el.offsetParent !== null);
const iconButton = 'card flex items-center justify-center h-11 w-11 rounded-xl hover:bg-black/10 transition-colors';
const iconButtonStyle = { color: 'var(--text-strong)' };

/**
 * Compact top navigation below lg (the sidebar takes over the identity from md). Same destinations as the desktop
 * topbar. The drawer is a modal dialog: focus moves in, Tab is trapped, Escape
 * closes it and focus returns to the menu button.
 */
export default function MobileNav() {
  const pathname = usePathname();
  // The drawer is open for the path it was opened on, so it closes by itself on navigation.
  const [openAt, setOpenAt] = useState<string | null>(null);
  const open = openAt === pathname;
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const drawerRef = useRef<HTMLDivElement>(null);

  const close = () => setOpenAt(null);
  const closeAndFocusButton = () => {
    setOpenAt(null);
    menuButtonRef.current?.focus();
  };

  useEffect(() => {
    if (!open) return;
    visibleFocusables(drawerRef.current)[0]?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        closeAndFocusButton();
        return;
      }
      if (e.key !== 'Tab') return;
      const items = visibleFocusables(drawerRef.current);
      if (items.length === 0) return;
      const first = items[0];
      const last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [open]);

  return (
    <div>
      <Card appearance='mate' noPadding color='red' intensity={200} className='flex items-center justify-between gap-x-3 py-2 px-4 rounded-xl'>
        <Link href='/' className='flex items-center min-w-0' aria-label={`${site.name} - home`}>
          <AvatarImage src='/avatar.jpg'/>
        </Link>
        <div className='flex items-center gap-x-2 shrink-0'>
          <Link href={mailto} aria-label='Send email' className={`${iconButton} md:hidden`} style={iconButtonStyle}>
            <FaEnvelope size={20} aria-hidden='true'/>
          </Link>
          <button
            ref={menuButtonRef}
            type='button'
            onClick={() => setOpenAt(open ? null : pathname)}
            aria-expanded={open}
            aria-controls='mobile-nav-drawer'
            aria-label={open ? 'Close menu' : 'Open menu'}
            className={iconButton}
            style={iconButtonStyle}
          >
            {open ? <FaXmark size={22} aria-hidden='true'/> : <FaBars size={22} aria-hidden='true'/>}
          </button>
        </div>
      </Card>
      {open && (
        <>
          {/* Backdrop: pointer-only, keyboard users close with Escape or the close button. */}
          <div className='fixed inset-0 z-40 bg-black/30' onClick={close} aria-hidden='true'/>
          <div
            id='mobile-nav-drawer'
            ref={drawerRef}
            role='dialog'
            aria-modal='true'
            aria-label='Navigation menu'
            className='fixed right-0 top-0 z-50 h-full w-[80%] max-w-xs overflow-y-auto p-4'
            style={{ background: 'var(--background)' }}
          >
            <div className='flex justify-end mb-4'>
              <button type='button' onClick={closeAndFocusButton} aria-label='Close menu' className={iconButton} style={iconButtonStyle}>
                <FaXmark size={22} aria-hidden='true'/>
              </button>
            </div>
            <nav aria-label='Primary'>
              <ul className='flex flex-col gap-y-2'>
                {navItems.map(({ label, href }) => (
                  <li key={href}>
                    <LinkButton href={href} label={label} appearance='ghost' color='red' intensity={600} className='w-full justify-start' current={pathname === href || pathname.startsWith(`${href}/`)}/>
                  </li>
                ))}
              </ul>
            </nav>
            {/* From md the sidebar already shows the contact links. */}
            <div className='mt-4 md:hidden'>
              <ContactLinks/>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
