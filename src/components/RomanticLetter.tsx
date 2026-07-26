import { motion } from 'motion/react';
import { Heart } from 'lucide-react';

export function RomanticLetter() {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1 }}
      className="max-w-2xl w-full bg-white/80 backdrop-blur-md p-8 md:p-12 rounded-3xl shadow-2xl border border-pink-100 text-center relative overflow-hidden"
    >
      <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-pink-400 via-rose-500 to-pink-400" />
      
      <motion.div
        animate={{ scale: [1, 1.1, 1] }}
        transition={{ repeat: Infinity, duration: 2 }}
        className="flex justify-center mb-6"
      >
        <Heart className="w-16 h-16 text-rose-500 fill-rose-500" />
      </motion.div>

      <h1 className="text-4xl md:text-5xl font-serif text-rose-800 mb-6 dir-rtl">
        إلى أغلى إنسانة.. نيرة
      </h1>

      <div className="space-y-4 text-lg md:text-xl text-gray-700 leading-relaxed font-serif text-right dir-rtl" dir="rtl">
        <p>
          يا نيرة، أنتِ لستِ مجرد شخص في حياتي، أنتِ الحياة نفسها. كل لحظة معكِ هي هدية من القدر، وكل ابتسامة منكِ تضيء عالمي.
        </p>
        <p>
          كتبت لكِ هذه الرسالة لأعبر لكِ عن حبي العميق الذي لا تصفه الكلمات. أنتِ رفيقة دربي، وحلمي الذي تحقق.
        </p>
        <p>
          أتمنى أن تبقى ضحكتكِ دائماً تملأ أيامي، وأن نظل معاً للأبد.
        </p>
      </div>

      <div className="mt-10 pt-8 border-t border-pink-100">
        <p className="text-2xl font-serif text-rose-700">
          مع كل حبي،
          <br />
          <span className="font-bold">ناصر</span>
        </p>
      </div>

      <motion.div 
        className="absolute -bottom-4 -right-4 opacity-10"
        animate={{ rotate: 360 }}
        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
      >
        <Heart className="w-32 h-32 text-rose-500" />
      </motion.div>
    </motion.div>
  );
}
