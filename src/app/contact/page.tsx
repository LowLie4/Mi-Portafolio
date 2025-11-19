'use client';

import ContactForm from '@/components/ContactForm';
import { motion } from 'framer-motion';

export default function ContactPage() {
    return (
        <div className="max-w-2xl mx-auto py-12">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-center mb-12"
            >
                <h1 className="text-4xl font-bold mb-4">Contáctame</h1>
                <p className="text-gray-400">
                    ¿Tienes un proyecto en mente o simplemente quieres saludar?
                    Completa el formulario y te responderé lo antes posible.
                </p>
            </motion.div>

            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
            >
                <ContactForm />
            </motion.div>
        </div>
    );
}
