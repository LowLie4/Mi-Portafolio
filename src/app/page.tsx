'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { FiArrowRight, FiGithub, FiLinkedin } from 'react-icons/fi';

export default function Home() {
  return (
    <div className="min-h-[80vh] flex items-center justify-center">
      <div className="w-full grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 items-start">

        {/* Left Column: Headline */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="space-y-6"
        >
          <h2 className="text-blue-400 font-medium tracking-wide uppercase text-sm">
            David Fernandes Batista
          </h2>
          <h1 className="text-6xl md:text-8xl font-bold tracking-tighter leading-none">
            Software <br />
            <span className="text-gradient">Developer.</span>
          </h1>
        </motion.div>

        {/* Right Column: Bio & Links */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.8, ease: "easeOut" }}
          className="space-y-8 lg:pt-4"
        >
          <div className="flex items-start gap-6">
            {/* Small Avatar Option 1 */}
            <div className="w-16 h-16 shrink-0 rounded-full overflow-hidden bg-gray-800 border border-white/10">
              {/* Placeholder for avatar */}
              <div className="w-full h-full flex items-center justify-center text-gray-500 text-xs font-bold bg-gradient-to-br from-blue-900/50 to-purple-900/50">
                DF
              </div>
              {/* <Image src="/profile.jpg" alt="David" width={64} height={64} className="object-cover" /> */}
            </div>

            <div className="space-y-4">
              <p className="text-xl text-gray-300 leading-relaxed">
                Ingeniero Informático apasionado por crear soluciones digitales elegantes y eficientes.
                Especializado en desarrollo Full Stack y experiencias interactivas.
              </p>

              <div className="flex flex-wrap gap-6 text-sm font-medium">
                <Link href="/about" className="flex items-center gap-2 hover:text-blue-400 transition-colors">
                  Sobre mí <FiArrowRight />
                </Link>
                <Link href="/projects" className="flex items-center gap-2 hover:text-blue-400 transition-colors">
                  Mis Proyectos <FiArrowRight />
                </Link>
              </div>

              <div className="flex gap-4 pt-2">
                <a
                  href="https://github.com/LowLie4"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 glass rounded-full hover:bg-white/10 transition-colors text-gray-400 hover:text-white"
                >
                  <FiGithub size={20} />
                </a>
                <a
                  href="https://www.linkedin.com/in/david-fernandes-batista-0880382aa/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 glass rounded-full hover:bg-white/10 transition-colors text-gray-400 hover:text-white"
                >
                  <FiLinkedin size={20} />
                </a>
              </div>
            </div>
          </div>
        </motion.div>

      </div>
    </div>
  );
}
