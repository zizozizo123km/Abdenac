/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { RomanticLetter } from './components/RomanticLetter';
import { ReplyBox } from './components/ReplyBox';
import { AudioPlayer } from './components/AudioPlayer';
import romanticBg from './assets/images/romantic_background_1785104644090.jpg';

export default function App() {
  return (
    <div 
      className="min-h-screen w-full flex flex-col items-center justify-start py-12 px-4 md:px-8 bg-cover bg-center bg-fixed relative"
      style={{ backgroundImage: `url(${romanticBg})` }}
    >
      {/* Overlay to ensure readability */}
      <div className="absolute inset-0 bg-pink-100/20 pointer-events-none" />
      
      <div className="relative z-10 w-full flex flex-col items-center">
        <RomanticLetter />
        <ReplyBox />
      </div>

      <AudioPlayer />
      
      <footer className="mt-12 text-rose-900/60 font-serif text-sm relative z-10">
        صُنع بكل حب من أجل نيرة بواسطة ناصر &copy; 2026
      </footer>
    </div>
  );
}
