import React, { useState } from 'react';
import { X, CheckCircle2, Send, Sparkles } from 'lucide-react';
import confetti from 'canvas-confetti';
import { CarConfigState } from '../../types/car';
import { ATELIERS } from '../../data/carConfig';

interface ReserveModalProps {
  isOpen: boolean;
  onClose: () => void;
  config: CarConfigState;
}

export const ReserveModal: React.FC<ReserveModalProps> = ({
  isOpen,
  onClose,
  config,
}) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [selectedAtelier, setSelectedAtelier] = useState('Monaco');
  const [submitted, setSubmitted] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    try {
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#eab308', '#ffffff', '#38bdf8'],
      });
    } catch {
      // ignore
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-xl">
      <div className="relative w-full max-w-xl glass-panel p-6 sm:p-8 rounded-2xl border border-white/20 shadow-2xl">
        <button
          onClick={onClose}
          className="absolute top-6 right-6 p-2 rounded-full border border-white/15 text-neutral-400 hover:text-white"
        >
          <X size={18} />
        </button>

        {submitted ? (
          <div className="py-8 text-center space-y-4">
            <div className="w-16 h-16 rounded-full bg-amber-400/10 border border-amber-400/30 text-amber-400 flex items-center justify-center mx-auto">
              <CheckCircle2 size={32} />
            </div>
            <h3 className="font-cinzel text-2xl font-bold text-white">
              COMMISSION INQUIRY CONFIRMED
            </h3>
            <p className="text-xs font-space text-neutral-300 max-w-md mx-auto leading-relaxed">
              Thank you, <strong className="text-white">{name || 'Client'}</strong>. Your bespoke specification dossier for the <strong className="text-amber-400">VÉLOR V12 ({config.paint.name})</strong> has been routed to the private client concierge at Atelier {selectedAtelier}.
            </p>
            <p className="text-[11px] font-space text-neutral-500">
              A private liaison will contact you within 4 business hours.
            </p>
            <div className="pt-4">
              <button
                onClick={onClose}
                className="px-8 py-3 rounded-full bg-white text-black font-space font-bold uppercase text-xs tracking-widest hover:bg-amber-400 transition-colors cursor-pointer"
              >
                RETURN TO EXPERIENCE
              </button>
            </div>
          </div>
        ) : (
          <div>
            <div className="flex items-center space-x-2 text-amber-400 mb-1">
              <Sparkles size={16} />
              <span className="text-xs font-space font-bold uppercase tracking-widest">
                DIGITAL CONCEPT DOSSIER REQUEST
              </span>
            </div>
            <h3 className="font-cinzel text-2xl font-bold text-white">
              VÉLOR V12 SPECIFICATION DOSSIER
            </h3>
            <p className="text-xs font-space text-neutral-400 mt-1 mb-6">
              Request a full high-resolution technical engineering package and digital 3D model dossier. (Fictional concept vehicle authored for design and engineering study).
            </p>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-[10px] font-space uppercase tracking-widest text-neutral-400 mb-1">
                  Full Name / Entity *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Lord Alexander Sinclair"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/15 text-white placeholder:text-neutral-600 text-xs font-space focus:outline-none focus:border-amber-400"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] font-space uppercase tracking-widest text-neutral-400 mb-1">
                    Direct Email *
                  </label>
                  <input
                    type="email"
                    required
                    placeholder="client@domain.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/15 text-white placeholder:text-neutral-600 text-xs font-space focus:outline-none focus:border-amber-400"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-space uppercase tracking-widest text-neutral-400 mb-1">
                    Telephone (WhatsApp/Signal) *
                  </label>
                  <input
                    type="tel"
                    required
                    placeholder="+377 98 06 20 00"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/15 text-white placeholder:text-neutral-600 text-xs font-space focus:outline-none focus:border-amber-400"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-space uppercase tracking-widest text-neutral-400 mb-1">
                  Preferred Delivery Atelier
                </label>
                <select
                  value={selectedAtelier}
                  onChange={(e) => setSelectedAtelier(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl bg-[#111317] border border-white/15 text-white text-xs font-space focus:outline-none focus:border-amber-400 cursor-pointer"
                >
                  {ATELIERS.map((a) => (
                    <option key={a.city} value={a.city} className="bg-[#111317] text-white">
                      Atelier {a.city} ({a.country})
                    </option>
                  ))}
                </select>
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  className="w-full py-4 rounded-full bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-black font-space font-bold uppercase tracking-widest text-xs flex items-center justify-center space-x-2 transition-all shadow-[0_0_20px_rgba(245,158,11,0.3)] cursor-pointer"
                >
                  <span>SUBMIT ALLOCATION REQUEST</span>
                  <Send size={14} />
                </button>
              </div>
            </form>
          </div>
        )}
      </div>
    </div>
  );
};
