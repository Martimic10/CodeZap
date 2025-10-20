import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';

const TimelineStep = ({ number, title, description, delay, isLast }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <div ref={ref} className="relative flex items-start gap-8">
      {/* Timeline line */}
      {!isLast && (
        <motion.div
          initial={{ scaleY: 0 }}
          animate={isInView ? { scaleY: 1 } : { scaleY: 0 }}
          transition={{ duration: 0.8, delay: delay + 0.3 }}
          className="absolute left-8 top-20 w-0.5 h-full bg-gradient-to-b from-neon-green to-transparent origin-top"
        />
      )}

      {/* Content */}
      <motion.div
        initial={{ opacity: 0, x: -30 }}
        animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -30 }}
        transition={{ duration: 0.6, delay }}
        className="flex items-start gap-8 w-full"
      >
        {/* Number circle */}
        <motion.div
          initial={{ scale: 0 }}
          animate={isInView ? { scale: 1 } : { scale: 0 }}
          transition={{ duration: 0.5, delay: delay + 0.2, type: "spring" }}
          className="relative flex-shrink-0 w-16 h-16 rounded-full bg-neon-green flex items-center justify-center text-2xl font-bold text-dark-bg shadow-lg shadow-neon-green/50 z-10"
        >
          {number}
          <motion.div
            animate={{ scale: [1, 1.2, 1], opacity: [0.5, 0, 0.5] }}
            transition={{ duration: 2, repeat: Infinity, delay: delay }}
            className="absolute inset-0 rounded-full bg-neon-green"
          />
        </motion.div>

        {/* Text content */}
        <div className="flex-1 pb-12">
          <h3 className="text-2xl md:text-3xl font-bold mb-3 text-white">
            {title}
          </h3>
          <p className="text-gray-400 text-lg leading-relaxed">
            {description}
          </p>
        </div>
      </motion.div>
    </div>
  );
};

const HowItWorks = ({ onAuthClick }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  const steps = [
    {
      number: 1,
      title: 'Paste Your Code',
      description: 'Simply paste any code snippet into CodeZap. Support for 100+ programming languages and frameworks. No setup required, just paste and go.'
    },
    {
      number: 2,
      title: 'AI Organization',
      description: 'Our AI instantly analyzes your code, detects the language, identifies patterns, and automatically tags it with relevant keywords, frameworks, and use cases.'
    },
    {
      number: 3,
      title: 'Search & Share',
      description: 'Find any snippet instantly with smart search. Share privately with your team or publicly with the community. Export, embed, or integrate with your workflow.'
    }
  ];

  return (
    <section id="how-it-works" ref={ref} className="py-24 bg-dark-bg relative overflow-hidden">
      {/* Background elements */}
      <div className="absolute inset-0 circuit-pattern opacity-30" />
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 50, repeat: Infinity, ease: "linear" }}
        className="absolute top-1/4 right-10 w-96 h-96 border border-neon-green/10 rounded-full"
      />

      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-white">
            How It{' '}
            <span className="bg-gradient-to-r from-neon-green to-emerald-400 bg-clip-text text-transparent">
              Works
            </span>
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Get started in seconds. No complicated setup, no learning curve.
          </p>
        </motion.div>

        <div className="max-w-4xl mx-auto">
          {steps.map((step, index) => (
            <TimelineStep
              key={index}
              number={step.number}
              title={step.title}
              description={step.description}
              delay={index * 0.2}
              isLast={index === steps.length - 1}
            />
          ))}
        </div>

        {/* CTA Button */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="text-center mt-16"
        >
          <motion.button
            onClick={onAuthClick}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-10 py-5 bg-neon-green text-dark-bg font-bold rounded-lg text-xl shadow-lg shadow-neon-green/50 hover:shadow-neon-green/70 transition-all duration-300"
          >
            Try It Free
          </motion.button>
          <p className="mt-4 text-gray-500 text-sm">
            No credit card required • Free forever plan available
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default HowItWorks;
