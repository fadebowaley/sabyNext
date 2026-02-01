'use client';

export default function SocialProofSection() {
  return (
    <section className="py-12 md:py-16 px-6 bg-gray-50">

      <div className="relative max-w-6xl mx-auto">
        <div className="flex flex-col lg:flex-row items-center justify-center gap-8 lg:gap-12">
          {/* Avatar Group */}
          <div className="flex items-center -space-x-3">
            {/* Avatar 1 */}
            <div className="relative">
              <div className="w-12 h-12 rounded-full border-2 border-white overflow-hidden shadow-md">
                <img
                  src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face"
                  alt="User 1"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            {/* Avatar 2 */}
            <div className="relative">
              <div className="w-12 h-12 rounded-full border-2 border-white overflow-hidden shadow-md">
                <img
                  src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face"
                  alt="User 2"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            {/* Avatar 3 */}
            <div className="relative">
              <div className="w-12 h-12 rounded-full border-2 border-white overflow-hidden shadow-md">
                <img
                  src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&h=150&fit=crop&crop=face"
                  alt="User 3"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            {/* Avatar 4 */}
            <div className="relative">
              <div className="w-12 h-12 rounded-full border-2 border-white overflow-hidden shadow-md">
                <img
                  src="https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face"
                  alt="User 4"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            {/* Avatar 5 */}
            <div className="relative">
              <div className="w-12 h-12 rounded-full border-2 border-white overflow-hidden shadow-md">
                <img
                  src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&h=150&fit=crop&crop=face"
                  alt="User 5"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>

          {/* Text and Arrow */}
          <div className="flex items-center gap-3">
            <div className="text-center lg:text-left">
              <h3 className="title-russo-h3 text-lg lg:text-xl font-semibold text-gray-800 mb-1">
                Join the waitlist for early access
              </h3>
              <p className="text-gray-600 text-sm">
                Be among the first to experience SABY's intelligent platform.
              </p>
            </div>
            
            {/* Hand-drawn style arrow */}
            <div className="flex-shrink-0">
              <svg 
                width="20" 
                height="20" 
                viewBox="0 0 32 32" 
                fill="none" 
                className="text-gray-800"
              >
                <path 
                  d="M8 16L24 16M24 16L18 10M24 16L18 22" 
                  stroke="currentColor" 
                  strokeWidth="2.5" 
                  strokeLinecap="round" 
                  strokeLinejoin="round"
                  className="drop-shadow-lg"
                />
              </svg>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
