import { motion } from 'framer-motion';

export default function Maintenance() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.15,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 15 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: 'easeOut' },
    },
  };

  return (
    <div className="relative min-h-screen w-full bg-gradient-to-br from-slate-50 via-slate-50 to-slate-100 overflow-hidden">
      <div className="absolute inset-0 opacity-3">
        <div className="absolute top-1/4 -left-48 w-96 h-96 rounded-full bg-emerald-900/20 blur-3xl"></div>
        <div className="absolute bottom-1/4 -right-48 w-96 h-96 rounded-full bg-amber-600/20 blur-3xl"></div>
      </div>

      <svg
        className="absolute inset-0 w-full h-full opacity-5 pointer-events-none"
        viewBox="0 0 1200 800"
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          <pattern id="maritime-pattern" x="0" y="0" width="200" height="200" patternUnits="userSpaceOnUse">
            <path d="M 50 20 Q 100 40 150 20 T 250 20" stroke="#047857" fill="none" strokeWidth="1" opacity="0.5" />
            <circle cx="100" cy="100" r="15" fill="none" stroke="#047857" strokeWidth="1" opacity="0.4" />
            <rect x="30" y="140" width="20" height="40" fill="#047857" opacity="0.3" />
            <rect x="140" y="140" width="20" height="40" fill="#047857" opacity="0.3" />
          </pattern>
        </defs>
        <rect width="1200" height="800" fill="url(#maritime-pattern)" />
      </svg>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="relative z-10 flex flex-col items-center justify-center min-h-screen px-4 sm:px-6 lg:px-8"
      >
        <motion.div
          variants={itemVariants}
          className="mb-12 sm:mb-16 lg:mb-20"
        >
          <div className="w-40 sm:w-48 h-auto">
            <img
              src="/WhatsApp_Image_2026-02-26_at_21.58.59.jpeg"
              alt="Meba Brasil Logo"
              className="w-full h-auto drop-shadow-lg"
              loading="eager"
              decoding="async"
            />
          </div>
        </motion.div>

        <motion.div
          variants={itemVariants}
          className="text-center max-w-3xl"
        >
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-black text-emerald-950 mb-6 sm:mb-8 leading-tight tracking-tight">
            Under Maintenance
          </h1>

          <p className="text-lg sm:text-xl lg:text-2xl text-slate-700 leading-relaxed font-light max-w-2xl mx-auto">
            Our website is currently undergoing scheduled maintenance. We are working to enhance our global sugar trading platform to serve you better. We will be back online shortly.
          </p>
        </motion.div>

        <motion.div
          variants={itemVariants}
          className="mt-16 sm:mt-20 lg:mt-24 flex items-center gap-2"
        >
          <div className="flex gap-2">
            <motion.div
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="w-2 h-2 rounded-full bg-gradient-to-r from-emerald-600 to-amber-500"
            />
            <motion.div
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 2, repeat: Infinity, delay: 0.3 }}
              className="w-2 h-2 rounded-full bg-gradient-to-r from-emerald-600 to-amber-500"
            />
            <motion.div
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 2, repeat: Infinity, delay: 0.6 }}
              className="w-2 h-2 rounded-full bg-gradient-to-r from-emerald-600 to-amber-500"
            />
          </div>
          <span className="text-sm font-medium text-slate-600 ml-3">In Progress</span>
        </motion.div>

        <motion.div
          variants={itemVariants}
          className="mt-12 sm:mt-16 text-center text-xs sm:text-sm text-slate-500 font-light"
        >
          <p>© 2026 Meba Brasil • Global Sugar Trading & Logistics</p>
        </motion.div>
      </motion.div>

      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-emerald-200/50 to-transparent"></div>
    </div>
  );
}
