'use client'
import { Card } from 'azeriand-library';
import ContactLinks from './contactLinks';

/** Desktop sidebar: logo and contact links. Who I am (name, role) is the first card of the page. */
export default function Sidebar() {
  return (
    <div className='w-full flex flex-col gap-y-4'>
        <img src='/azeriand.png' alt="Azeriand logo" width={350} height={150} className='card w-full h-auto rounded-xl'/>
        <Card as='div' appearance='outlined' color='red' intensity={300} className='flex flex-col gap-y-2 w-full h-fit rounded-xl p-4!'>
            <h2 className='font-bold px-4' style={{ color: 'var(--text-red)' }}>Contact</h2>
            <ContactLinks/>
        </Card>
    </div>
  );
}
