import React, { useState, useEffect } from 'react';
import { X, Smartphone, CreditCard, CheckCircle2, Loader2, ShieldCheck, AlertCircle } from 'lucide-react';
import { useTranslation } from 'react-i18next';

interface PaymentModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
  amount: number;
}

export const PaymentModal: React.FC<PaymentModalProps> = ({ isOpen, onClose, onSuccess, amount }) => {
  const { t } = useTranslation();
  const [step, setStep] = useState<'method' | 'processing' | 'success'>('method');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  if (!isOpen) return null;

  const handlePay = () => {
    if (!phoneNumber) return;
    setIsLoading(true);
    setStep('processing');
    
    // Simulate USSD Push / Payment Processing
    setTimeout(() => {
      setIsLoading(false);
      setStep('success');
      setTimeout(() => {
        onSuccess();
        onClose();
      }, 2000);
    }, 3500);
  };

  return (
    <div className="fixed inset-0 z-[200] flex items-center justify-center p-6 bg-slate-950/80 backdrop-blur-md">
      <div className="bg-slate-900 border border-white/10 w-full max-w-md rounded-[2.5rem] overflow-hidden shadow-2xl animate-in zoom-in-95">
        <div className="relative p-8">
          <button 
            onClick={onClose}
            className="absolute top-6 right-6 p-2 rounded-full hover:bg-white/5 transition-colors"
          >
            <X className="w-5 h-5 text-white/40" />
          </button>

          {step === 'method' && (
            <div className="space-y-8 mt-4">
              <div className="text-center space-y-2">
                <div className="w-16 h-16 bg-amber-500/10 rounded-2xl flex items-center justify-center mx-auto mb-4 border border-amber-500/20">
                  <CreditCard className="w-8 h-8 text-amber-500" />
                </div>
                <h3 className="text-2xl font-black text-white italic">Premium Upgrade</h3>
                <p className="text-slate-400 font-medium">Unlock unlimited invitation downloads for this event.</p>
              </div>

              <div className="bg-white/5 rounded-2xl p-6 border border-white/5">
                <div className="flex justify-between items-center mb-6">
                  <span className="text-sm font-bold text-slate-400 uppercase tracking-widest">Amount Due</span>
                  <span className="text-2xl font-black text-white">TSH {amount.toLocaleString()}</span>
                </div>

                <div className="space-y-4">
                  <label className="block text-[10px] font-black text-slate-500 uppercase tracking-widest px-1">Mobile Money Phone Number</label>
                  <div className="relative">
                    <Smartphone className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500" />
                    <input 
                      type="tel"
                      value={phoneNumber}
                      onChange={e => setPhoneNumber(e.target.value)}
                      placeholder="07XX XXX XXX"
                      className="w-full bg-slate-950 border border-white/10 rounded-xl py-4 pl-12 pr-4 text-white font-bold outline-none focus:border-amber-500 transition-colors"
                    />
                  </div>
                </div>
              </div>

              <button 
                onClick={handlePay}
                disabled={!phoneNumber || isLoading}
                className="w-full btn-primary py-5 rounded-2xl font-black text-lg shadow-xl shadow-amber-500/10 flex items-center justify-center gap-3 disabled:opacity-50"
              >
                Pay with Mobile Money
              </button>

              <div className="flex items-center justify-center gap-2 text-[10px] font-bold text-slate-500 uppercase tracking-[0.2em]">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" />
                Secure Payment by BongoPay
              </div>
            </div>
          )}

          {step === 'processing' && (
            <div className="py-12 flex flex-col items-center justify-center text-center space-y-6">
              <div className="relative">
                <div className="w-24 h-24 rounded-full border-4 border-white/5 border-t-amber-500 animate-spin" />
                <Smartphone className="absolute inset-0 m-auto w-10 h-10 text-amber-500" />
              </div>
              <div className="space-y-2">
                <h3 className="text-xl font-black text-white uppercase tracking-tighter">Check Your Phone</h3>
                <p className="text-slate-400 text-sm max-w-[240px] leading-relaxed">
                  A payment prompt has been sent to <strong>{phoneNumber}</strong>. Please enter your PIN to complete the transaction.
                </p>
              </div>
            </div>
          )}

          {step === 'success' && (
            <div className="py-12 flex flex-col items-center justify-center text-center space-y-6 animate-in zoom-in-95">
              <div className="w-24 h-24 bg-emerald-500 rounded-full flex items-center justify-center shadow-[0_0_40px_rgba(16,185,129,0.3)]">
                <CheckCircle2 className="w-12 h-12 text-white" />
              </div>
              <div className="space-y-2">
                <h3 className="text-2xl font-black text-white italic">Payment Successful!</h3>
                <p className="text-slate-400 font-medium">Your event has been upgraded to Premium.</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
