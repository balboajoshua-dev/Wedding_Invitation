import type { Metadata } from 'next';
import './globals.css';
export const metadata:Metadata={title:"Rei & Geneva | 10 September 2027",description:"Wedding celebration of Rei Joshua Balboa and Geneva Krizle Artuz.",robots:{index:false,follow:false}};
export default function Layout({children}:{children:React.ReactNode}){return <html lang="en"><body>{children}</body></html>}
