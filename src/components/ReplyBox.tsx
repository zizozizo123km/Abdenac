import { useState, useEffect } from 'react';
import { collection, addDoc, query, orderBy, onSnapshot, serverTimestamp } from 'firebase/firestore';
import { db } from '../lib/firebase';
import { motion, AnimatePresence } from 'motion/react';
import { MessageCircle, Send, User } from 'lucide-react';

interface Reply {
  id: string;
  author: string;
  content: string;
  timestamp: any;
}

export function ReplyBox() {
  const [replies, setReplies] = useState<Reply[]>([]);
  const [content, setContent] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    const q = query(collection(db, 'replies'), orderBy('timestamp', 'desc'));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const data = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      })) as Reply[];
      setReplies(data);
    });
    return () => unsubscribe();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!content.trim()) return;

    setIsSubmitting(true);
    try {
      await addDoc(collection(db, 'replies'), {
        author: 'نيرة', // Defaulting to Nayra for context, but could be anyone
        content: content.trim(),
        timestamp: serverTimestamp()
      });
      setContent('');
    } catch (error) {
      console.error('Error adding reply:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="max-w-2xl w-full mt-12 bg-white/60 backdrop-blur-sm p-6 rounded-2xl border border-pink-50 shadow-lg">
      <h2 className="text-2xl font-serif text-rose-800 mb-6 flex items-center justify-end gap-2" dir="rtl">
        <MessageCircle className="w-6 h-6 text-rose-500" />
        اتركي ردكِ هنا
      </h2>

      <form onSubmit={handleSubmit} className="mb-8" dir="rtl">
        <textarea
          value={content}
          onChange={(e) => setContent(e.target.value)}
          placeholder="اكتبي رسالتكِ هنا..."
          className="w-full p-4 rounded-xl border border-pink-200 focus:ring-2 focus:ring-rose-400 focus:border-transparent outline-none bg-white/80 resize-none h-24 transition-all"
        />
        <button
          type="submit"
          disabled={isSubmitting || !content.trim()}
          className="mt-3 w-full bg-rose-500 hover:bg-rose-600 disabled:bg-gray-300 text-white font-bold py-3 px-6 rounded-xl transition-all flex items-center justify-center gap-2 shadow-md hover:shadow-lg"
        >
          {isSubmitting ? 'جاري الإرسال...' : 'إرسال الرد'}
          <Send className="w-4 h-4" />
        </button>
      </form>

      <div className="space-y-4 max-h-60 overflow-y-auto pr-2 custom-scrollbar" dir="rtl">
        <AnimatePresence>
          {replies.map((reply) => (
            <motion.div
              key={reply.id}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-white/90 p-4 rounded-xl border border-rose-50 shadow-sm"
            >
              <div className="flex items-center gap-2 mb-1">
                <User className="w-4 h-4 text-rose-400" />
                <span className="font-bold text-rose-700 text-sm">{reply.author}</span>
              </div>
              <p className="text-gray-700">{reply.content}</p>
            </motion.div>
          ))}
        </AnimatePresence>
        {replies.length === 0 && (
          <p className="text-center text-gray-500 italic">لا توجد ردود بعد..</p>
        )}
      </div>
    </div>
  );
}
