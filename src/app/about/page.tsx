'use client';

import { motion } from 'framer-motion';
import { FiCode, FiLayout, FiDatabase, FiTool, FiCpu, FiServer, FiSmartphone } from 'react-icons/fi';
import { FaUnity, FaPython, FaJava, FaDocker, FaLinux, FaMobile } from 'react-icons/fa';
import { SiSharp, SiGo } from 'react-icons/si';

const skills = [
  { name: 'C# / .NET', icon: SiSharp, color: 'text-purple-500' },
  { name: 'Unity 3D', icon: FaUnity, color: 'text-white' },
  { name: 'Python', icon: FaPython, color: 'text-yellow-400' },
  { name: 'JavaScript / TS', icon: FiCode, color: 'text-yellow-300' },
  { name: 'C++', icon: FiCode, color: 'text-blue-600' },
  { name: 'Go', icon: SiGo, color: 'text-cyan-500' },
  { name: 'Lua', icon: FiCode, color: 'text-blue-400' },
  { name: 'Java', icon: FaJava, color: 'text-red-500' },
  { name: 'Flutter / Dart', icon: FaMobile, color: 'text-cyan-400' },
  { name: 'SQL', icon: FiDatabase, color: 'text-blue-300' },
  { name: 'Docker', icon: FaDocker, color: 'text-blue-500' },
  { name: 'Linux', icon: FaLinux, color: 'text-yellow-500' },
];

export default function About() {
  return (
    <div className="max-w-4xl mx-auto py-12 space-y-20">
      {/* Profile Section */}
      <section className="flex flex-col md:flex-row items-center gap-12">
        <motion.div
          initial={{ scale: 0.5, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="relative"
        >
          <div className="w-48 h-48 rounded-full overflow-hidden border-4 border-white/10 relative z-10 bg-gray-800">
            {/* Placeholder for profile image */}
            <div className="w-full h-full flex items-center justify-center text-gray-500 text-4xl font-bold bg-gradient-to-br from-blue-900 to-purple-900">
              DF
            </div>
          </div>
          {/* Animated Ring */}
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
            className="absolute -inset-4 rounded-full border border-dashed border-blue-500/30 z-0"
          />
          <div className="absolute -inset-4 rounded-full bg-gradient-to-tr from-blue-500/20 to-purple-500/20 blur-xl -z-10" />
        </motion.div>

        <motion.div
          initial={{ x: 50, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="flex-1 text-center md:text-left"
        >
          <h1 className="text-4xl font-bold mb-6">David Fernandes Batista</h1>
          <h2 className="text-xl text-blue-400 mb-4">Ingeniero Informático & Analista de Datos</h2>
          <div className="space-y-4 text-gray-300 leading-relaxed">
            <p>
              Apasionado por la informática desde temprana edad. Actualmente cursando un Máster en Análisis de Datos en la Universidad de Andorra (Online).
            </p>
            <p>
              Interesado en la tecnología y la programación, con gran motivación por seguir aprendiendo y aplicando conocimientos.
              Mi objetivo es participar en proyectos tecnológicos innovadores y aportar valor mediante habilidades técnicas y aprendizaje continuo.
            </p>
            <div className="pt-4">
              <a
                href="https://www.linkedin.com/in/david-fernandes-batista-0880382aa/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-full transition-colors"
              >
                LinkedIn Profile
              </a>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Experience & Education Grid */}
      <section className="grid md:grid-cols-2 gap-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h3 className="text-2xl font-bold mb-6 flex items-center gap-2">
            <FiServer className="text-blue-400" /> Experiencia Laboral
          </h3>
          <div className="space-y-8 border-l-2 border-white/10 pl-8 ml-2">
            <div className="relative">
              <span className="absolute -left-[39px] top-1 w-5 h-5 rounded-full bg-blue-500 border-4 border-[#0a0a0a]" />
              <h4 className="text-lg font-semibold text-white">ServiceDesk / HelpDesk</h4>
              <p className="text-blue-400 text-sm">Andorra Telecom | 2024 - 2025</p>
              <p className="text-gray-400 mt-2 text-sm">Resolución de incidencias y soporte técnico. Jornada completa.</p>
            </div>
            <div className="relative">
              <span className="absolute -left-[39px] top-1 w-5 h-5 rounded-full bg-gray-700 border-4 border-[#0a0a0a]" />
              <h4 className="text-lg font-semibold text-white">Técnico de Soporte Informático</h4>
              <p className="text-blue-400 text-sm">MDI Informàtica | 2018</p>
              <p className="text-gray-400 mt-2 text-sm">Prácticas de secundaria.</p>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
        >
          <h3 className="text-2xl font-bold mb-6 flex items-center gap-2">
            <FiCpu className="text-purple-400" /> Formación Académica
          </h3>
          <div className="space-y-8 border-l-2 border-white/10 pl-8 ml-2">
            <div className="relative">
              <span className="absolute -left-[39px] top-1 w-5 h-5 rounded-full bg-purple-500 border-4 border-[#0a0a0a]" />
              <h4 className="text-lg font-semibold text-white">Máster en Análisis de Datos</h4>
              <p className="text-purple-400 text-sm">Universidad de Andorra | 2025 - Presente</p>
            </div>
            <div className="relative">
              <span className="absolute -left-[39px] top-1 w-5 h-5 rounded-full bg-gray-700 border-4 border-[#0a0a0a]" />
              <h4 className="text-lg font-semibold text-white">Grado en Informática</h4>
              <p className="text-purple-400 text-sm">Universidad de Andorra | 2021 - 2025</p>
            </div>
            <div className="relative">
              <span className="absolute -left-[39px] top-1 w-5 h-5 rounded-full bg-gray-700 border-4 border-[#0a0a0a]" />
              <h4 className="text-lg font-semibold text-white">Bachillerato</h4>
              <p className="text-purple-400 text-sm">Lycée Comte de Foix | 2014 - 2021</p>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Skills Section */}
      <section>
        <motion.h2
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-2xl font-bold mb-8 text-center"
        >
          Habilidades Técnicas
        </motion.h2>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {skills.map((skill, index) => (
            <motion.div
              key={skill.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
              className="glass p-4 rounded-xl flex items-center gap-3 hover:bg-white/10 transition-colors"
            >
              <skill.icon className={`text-xl ${skill.color}`} />
              <span className="font-medium text-gray-200 text-sm">{skill.name}</span>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
}
