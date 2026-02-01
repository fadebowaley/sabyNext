'use client';

interface SuccessModalProps {
  isOpen: boolean;
  onClose: () => void;
  email: string;
}

export default function SuccessModal({ isOpen, onClose, email }: SuccessModalProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black bg-opacity-60 backdrop-blur-sm animate-fadeIn">
      <div className="relative w-full max-w-lg">
        {/* Success Card */}
        <div className="relative bg-gradient-to-br from-blue-50 via-white to-blue-50 rounded-3xl shadow-2xl overflow-hidden animate-scaleIn">
          {/* Confetti Background */}
          <div className="absolute inset-0 overflow-hidden">
            <div className="confetti confetti-1"></div>
            <div className="confetti confetti-2"></div>
            <div className="confetti confetti-3"></div>
            <div className="confetti confetti-4"></div>
            <div className="confetti confetti-5"></div>
            <div className="confetti confetti-6"></div>
            <div className="confetti confetti-7"></div>
            <div className="confetti confetti-8"></div>
            <div className="confetti confetti-9"></div>
            <div className="confetti confetti-10"></div>
          </div>

          {/* Close Button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 transition-colors z-10"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>

          {/* Content */}
          <div className="relative p-8 md:p-12 text-center">
            {/* Animated Success Icon */}
            <div className="mb-6 flex justify-center">
              <div className="relative">
                {/* Pulsing Circle */}
                <div className="absolute inset-0 bg-blue-400 rounded-full animate-ping opacity-75"></div>
                
                {/* Success Badge */}
                <div className="relative w-24 h-24 bg-gradient-to-br from-blue-500 to-blue-600 rounded-full flex items-center justify-center shadow-lg animate-bounce">
                  <svg className="w-12 h-12 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
              </div>
            </div>

            {/* Thank You Message */}
            <h2 className="title-russo-transparent title-russo-h2 text-4xl md:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-blue-800 mb-4 animate-slideUp">
              🎉 Thank You! 🎉
            </h2>

            <p className="text-xl md:text-2xl font-semibold text-gray-800 mb-3 animate-slideUp animation-delay-100">
              Welcome to SABY VIP Early Access!
            </p>

            {/* Email Confirmation */}
            <div className="inline-block px-6 py-3 bg-blue-100 border border-blue-300 rounded-lg mb-6 animate-slideUp animation-delay-200">
              <p className="text-sm text-gray-600 mb-1">We've saved your spot at:</p>
              <p className="text-lg font-bold text-blue-700">{email}</p>
            </div>

            {/* Message */}
            <div className="space-y-3 mb-8 animate-slideUp animation-delay-300">
              <p className="text-base text-gray-700 leading-relaxed">
                🚀 You're now part of an exclusive group getting first access to SABY!
              </p>
              <p className="text-base text-gray-700 font-medium">
                Our team will reach out to you soon with next steps and exclusive updates.
              </p>
            </div>

            {/* Buzzer Animation */}
            <div className="flex justify-center gap-2 mb-8">
              <div className="w-3 h-3 bg-blue-500 rounded-full animate-buzz animation-delay-0"></div>
              <div className="w-3 h-3 bg-blue-400 rounded-full animate-buzz animation-delay-100"></div>
              <div className="w-3 h-3 bg-blue-300 rounded-full animate-buzz animation-delay-200"></div>
            </div>

            {/* Action Button */}
            <button
              onClick={onClose}
              className="px-8 py-4 bg-gradient-to-r from-blue-500 to-blue-600 text-white font-bold rounded-xl hover:from-blue-400 hover:to-blue-500 transition-all shadow-lg shadow-blue-500/50 hover:shadow-xl hover:shadow-blue-500/60 transform hover:scale-105 duration-200 animate-slideUp animation-delay-400"
            >
              Got It! 🎊
            </button>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }

        @keyframes scaleIn {
          from {
            transform: scale(0.9);
            opacity: 0;
          }
          to {
            transform: scale(1);
            opacity: 1;
          }
        }

        @keyframes slideUp {
          from {
            transform: translateY(20px);
            opacity: 0;
          }
          to {
            transform: translateY(0);
            opacity: 1;
          }
        }

        @keyframes buzz {
          0%, 100% {
            transform: scale(1);
            opacity: 1;
          }
          50% {
            transform: scale(1.5);
            opacity: 0.5;
          }
        }

        @keyframes confettiFall {
          0% {
            transform: translateY(-100%) rotate(0deg);
            opacity: 1;
          }
          100% {
            transform: translateY(100vh) rotate(720deg);
            opacity: 0;
          }
        }

        .animate-fadeIn {
          animation: fadeIn 0.3s ease-out;
        }

        .animate-scaleIn {
          animation: scaleIn 0.5s ease-out;
        }

        .animate-slideUp {
          animation: slideUp 0.6s ease-out;
        }

        .animate-buzz {
          animation: buzz 1s infinite;
        }

        .animation-delay-0 {
          animation-delay: 0ms;
        }

        .animation-delay-100 {
          animation-delay: 100ms;
        }

        .animation-delay-200 {
          animation-delay: 200ms;
        }

        .animation-delay-300 {
          animation-delay: 300ms;
        }

        .animation-delay-400 {
          animation-delay: 400ms;
        }

        .confetti {
          position: absolute;
          width: 10px;
          height: 10px;
          background: #f59e0b;
          animation: confettiFall 3s linear infinite;
        }

        .confetti-1 { left: 10%; background: #3b82f6; animation-delay: 0s; }
        .confetti-2 { left: 20%; background: #8b5cf6; animation-delay: 0.5s; }
        .confetti-3 { left: 30%; background: #ec4899; animation-delay: 1s; }
        .confetti-4 { left: 40%; background: #10b981; animation-delay: 1.5s; }
        .confetti-5 { left: 50%; background: #f59e0b; animation-delay: 0.3s; }
        .confetti-6 { left: 60%; background: #ef4444; animation-delay: 0.8s; }
        .confetti-7 { left: 70%; background: #6366f1; animation-delay: 1.3s; }
        .confetti-8 { left: 80%; background: #14b8a6; animation-delay: 1.8s; }
        .confetti-9 { left: 90%; background: #f97316; animation-delay: 0.6s; }
        .confetti-10 { left: 95%; background: #a855f7; animation-delay: 1.1s; }
      `}</style>
    </div>
  );
}

