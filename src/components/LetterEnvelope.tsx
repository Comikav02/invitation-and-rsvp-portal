import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Heart } from 'lucide-react';

interface LetterEnvelopeProps {
  onOpen: () => void;
  celebrant?: string;
  occasion?: string;
  monogram?: string;
}

export default function LetterEnvelope({
  onOpen,
  celebrant = 'Yuveen',
  occasion = '1st Birthday',
  monogram = 'Y',
}: LetterEnvelopeProps) {
  const [stage, setStage] = useState<'sealed' | 'opening' | 'done'>('sealed');
  const [guest, setGuest] = useState({ prefix: '', name: '' });

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    setGuest({
      prefix: (params.get('prefix') || '').trim().slice(0, 12),
      name: (params.get('name') || 'Guest').trim().slice(0, 60),
    });
  }, []);

  const handleOpen = () => {
    if (stage !== 'sealed') return;
    setStage('opening');
    setTimeout(() => {
      setStage('done');
      onOpen();
    }, 1400);
  };

  const greeting = `Dear ${guest.prefix ? guest.prefix + ' ' : ''}${guest.name},`;

  const getSizeTier = (len: number) => {
    if (len <= 20) {
      return {
        envelopeSize: 'w-[300px] sm:w-[380px] h-[220px] sm:h-[260px]',
        greetingText: 'text-base sm:text-lg',
        subtitleText: 'text-[10px] sm:text-xs',
        titleText: 'text-lg sm:text-xl',
        heartMb: 'mb-3',
        subtitleMt: 'mt-3',
      };
    }
    if (len <= 32) {
      return {
        envelopeSize: 'w-[320px] sm:w-[400px] h-[240px] sm:h-[280px]',
        greetingText: 'text-sm sm:text-base',
        subtitleText: 'text-[9px] sm:text-[11px]',
        titleText: 'text-base sm:text-lg',
        heartMb: 'mb-2',
        subtitleMt: 'mt-2',
      };
    }
    if (len <= 48) {
      return {
        envelopeSize: 'w-[340px] sm:w-[420px] h-[270px] sm:h-[310px]',
        greetingText: 'text-xs sm:text-sm',
        subtitleText: 'text-[8px] sm:text-[10px]',
        titleText: 'text-base sm:text-lg',
        heartMb: 'mb-2',
        subtitleMt: 'mt-2',
      };
    }
    return {
      envelopeSize: 'w-[90vw] max-w-[440px] h-[300px] sm:h-[340px]',
      greetingText: 'text-[11px] sm:text-xs',
      subtitleText: 'text-[8px] sm:text-[9px]',
      titleText: 'text-sm sm:text-base',
      heartMb: 'mb-1.5',
      subtitleMt: 'mt-1.5',
    };
  };

  const tier = getSizeTier(greeting.length);

  return (
    <AnimatePresence>
      {stage !== 'done' && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5, ease: 'easeInOut' }}
          className="fixed inset-0 z-[100] bg-brand-cream flex flex-col items-center justify-center select-none overflow-hidden"
        >
          <div className="absolute inset-0 linen-texture opacity-40 pointer-events-none" />

          <div
            className={`relative ${tier.envelopeSize} cursor-pointer group`}
            onClick={handleOpen}
            role="button"
            tabIndex={0}
            aria-label="Open your birthday invitation"
            onKeyDown={(e) => e.key === 'Enter' && handleOpen()}
          >
            {/* Envelope back */}
            <div className="absolute inset-0 rounded-md bg-brand-primary/95 shadow-2xl border border-brand-gold/20 z-10" />

            {/* Letter card */}
            <motion.div
              animate={
                stage === 'opening'
                  ? { y: '-78%', scale: 1.04 }
                  : { y: '6%', scale: 1 }
              }
              transition={{ duration: 0.9, ease: 'easeOut', delay: stage === 'opening' ? 0.35 : 0 }}
              className="absolute left-[6%] right-[6%] bottom-0 h-[80%] bg-brand-cream rounded-sm shadow-xl z-20 flex flex-col items-center justify-center px-5 text-center border border-brand-gold/15"
            >
              <Heart className={`w-5 h-5 text-brand-gold ${tier.heartMb}`} />
              <p className={`font-serif ${tier.greetingText} text-brand-primary italic leading-snug break-words max-w-[90%]`}>
                {greeting}
              </p>
              <p className={`font-sans ${tier.subtitleText} uppercase tracking-[0.2em] text-brand-primary/60 ${tier.subtitleMt} leading-relaxed`}>
                You are lovingly invited to celebrate
              </p>
              <p className={`font-serif ${tier.titleText} text-brand-accent mt-1`}>
                {celebrant}&rsquo;s {occasion}
              </p>
            </motion.div>

            {/* Front flap */}
            <motion.div
              animate={stage === 'opening' ? { rotateX: 180 } : { rotateX: 0 }}
              transition={{ duration: 0.5, ease: 'easeInOut' }}
              style={{ transformOrigin: 'top', transformStyle: 'preserve-3d' }}
              className="absolute top-0 left-0 right-0 h-[52%] bg-brand-primary z-30 border border-brand-gold/25"
            >
              <div
                className="w-full h-full"
                style={{
                  clipPath: 'polygon(0 0, 100% 0, 50% 100%)',
                  background: 'linear-gradient(160deg, #A56FBE, #7B4B94)',
                }}
              />
            </motion.div>

            {/* Seal */}
            {stage === 'sealed' && (
              <div className="absolute left-1/2 top-[46%] -translate-x-1/2 -translate-y-1/2 z-40 w-11 h-11 rounded-full bg-brand-gold flex items-center justify-center shadow-md">
                <span className="font-serif text-brand-primary text-sm font-bold tracking-tight">
                  {monogram}
                </span>
              </div>
            )}
          </div>

          {stage === 'sealed' && (
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4, duration: 0.6 }}
              className="font-sans text-[10px] uppercase tracking-[0.3em] text-brand-primary/60 font-bold mt-8"
            >
              Tap the seal to open your invitation
            </motion.p>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
