import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';

const PricingCard = ({ plan, price, period, features, isPopular, delay, buttonText, buttonStyle, onAuthClick }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
      transition={{ duration: 0.6, delay }}
      className={`relative bg-gray-900/80 backdrop-blur-sm rounded-2xl p-8 border-2 ${
        isPopular ? 'border-neon-green shadow-2xl shadow-neon-green/20' : 'border-gray-800'
      } hover:border-neon-green/50 transition-all duration-300`}
    >
      {isPopular && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: delay + 0.2 }}
          className="absolute -top-4 left-1/2 transform -translate-x-1/2 bg-neon-green text-dark-bg px-6 py-1 rounded-full text-sm font-bold"
        >
          BEST VALUE
        </motion.div>
      )}

      <div className="text-center mb-8">
        <h3 className="text-2xl font-bold mb-2 text-white">{plan}</h3>
        <div className="flex items-baseline justify-center gap-1">
          <span className="text-5xl font-bold text-neon-green">${price}</span>
          {period && <span className="text-gray-400 text-lg">/{period}</span>}
        </div>
      </div>

      <ul className="space-y-4 mb-8">
        {features.map((feature, index) => (
          <motion.li
            key={index}
            initial={{ opacity: 0, x: -20 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
            transition={{ delay: delay + 0.1 * index }}
            className="flex items-start gap-3"
          >
            <span className="text-neon-green text-xl flex-shrink-0 mt-1">✓</span>
            <span className="text-gray-300">{feature}</span>
          </motion.li>
        ))}
      </ul>

      <motion.button
        onClick={onAuthClick}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className={`w-full py-4 rounded-lg font-bold text-lg transition-all duration-300 ${buttonStyle}`}
      >
        {buttonText}
      </motion.button>
    </motion.div>
  );
};

const Pricing = ({ onAuthClick }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  const plans = [
    {
      plan: 'Free',
      price: '0',
      period: null,
      features: [
        'Up to 50 code snippets',
        'AI-powered tagging',
        'Basic search functionality',
        'Public snippet sharing',
        'Community support'
      ],
      isPopular: false,
      buttonText: 'Get Started Free',
      buttonStyle: 'bg-gray-800 text-white hover:bg-gray-700 border-2 border-gray-700'
    },
    {
      plan: 'Premium',
      price: '29',
      period: 'one-time',
      features: [
        'Unlimited code snippets',
        'Advanced AI organization',
        'Private snippet collections',
        'Team collaboration tools',
        'Priority support',
        'Code optimization suggestions',
        'Custom tags and categories',
        'Export & backup options'
      ],
      isPopular: true,
      buttonText: 'Buy Premium Now',
      buttonStyle: 'bg-neon-green text-dark-bg hover:shadow-lg hover:shadow-neon-green/50'
    }
  ];

  return (
    <section id="pricing" ref={ref} className="py-24 bg-gradient-to-b from-gray-100 to-gray-200 relative overflow-hidden">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-gray-900">
            Simple,{' '}
            <span className="bg-gradient-to-r from-neon-green to-emerald-600 bg-clip-text text-transparent">
              Transparent Pricing
            </span>
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto mb-2">
            Start free, upgrade when you need more. No subscriptions, just one-time payment.
          </p>
          <motion.div
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : { opacity: 0 }}
            transition={{ delay: 0.3 }}
            className="flex items-center justify-center gap-2 text-gray-700 mt-4"
          >
            <svg className="w-5 h-5 text-blue-600" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M2.166 4.999A11.954 11.954 0 0010 1.944 11.954 11.954 0 0017.834 5c.11.65.166 1.32.166 2.001 0 5.225-3.34 9.67-8 11.317C5.34 16.67 2 12.225 2 7c0-.682.057-1.35.166-2.001zm11.541 3.708a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
            </svg>
            <span className="text-sm font-medium">Secure payments powered by Stripe</span>
          </motion.div>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {plans.map((plan, index) => (
            <PricingCard
              key={index}
              {...plan}
              delay={index * 0.2}
              onAuthClick={onAuthClick}
            />
          ))}
        </div>

        {/* Additional info */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : { opacity: 0 }}
          transition={{ delay: 0.6 }}
          className="text-center mt-12 text-gray-600"
        >
          <p className="text-sm">
            All plans include 256-bit SSL encryption and GDPR compliance
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default Pricing;
