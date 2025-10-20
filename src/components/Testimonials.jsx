import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';

const TestimonialCard = ({ quote, author, role, avatar, delay }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, scale: 0.9 }}
      animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.9 }}
      transition={{ duration: 0.6, delay }}
      className="bg-gray-900/50 backdrop-blur-sm rounded-xl p-8 border border-gray-800 hover:border-neon-green/50 transition-all duration-300"
    >
      <div className="mb-6">
        <svg className="w-10 h-10 text-neon-green/30" fill="currentColor" viewBox="0 0 24 24">
          <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
        </svg>
      </div>

      <p className="text-gray-300 text-lg mb-6 leading-relaxed italic">
        "{quote}"
      </p>

      <div className="flex items-center gap-4">
        <div className="w-12 h-12 rounded-full bg-gradient-to-br from-neon-green to-emerald-600 flex items-center justify-center text-dark-bg font-bold text-xl">
          {avatar}
        </div>
        <div>
          <h4 className="text-white font-semibold">{author}</h4>
          <p className="text-gray-400 text-sm">{role}</p>
        </div>
      </div>
    </motion.div>
  );
};

const Testimonials = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  const testimonials = [
    {
      quote: "CodeZap has completely changed how I manage my code snippets. The AI tagging is incredibly accurate, and I can find anything in seconds. Worth every penny!",
      author: "Sarah Chen",
      role: "Full Stack Developer",
      avatar: "SC"
    },
    {
      quote: "As a freelancer juggling multiple projects, CodeZap keeps me organized and productive. The one-time payment model is a breath of fresh air compared to endless subscriptions.",
      author: "Marcus Rodriguez",
      role: "Frontend Engineer",
      avatar: "MR"
    },
    {
      quote: "The AI optimization suggestions have helped me write better code. It's like having a senior dev reviewing my snippets 24/7. Game changer for learning!",
      author: "Alex Kim",
      role: "Junior Developer",
      avatar: "AK"
    }
  ];

  return (
    <section id="testimonials" ref={ref} className="py-24 bg-dark-bg relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 circuit-pattern opacity-20" />

      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-white">
            Loved by{' '}
            <span className="bg-gradient-to-r from-neon-green to-emerald-400 bg-clip-text text-transparent">
              Developers
            </span>
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Join thousands of developers who have streamlined their workflow with CodeZap
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {testimonials.map((testimonial, index) => (
            <TestimonialCard
              key={index}
              {...testimonial}
              delay={index * 0.2}
            />
          ))}
        </div>

        {/* Social proof */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ delay: 0.8 }}
          className="text-center mt-16"
        >
          <div className="flex items-center justify-center gap-8 flex-wrap">
            <div className="text-center">
              <div className="text-4xl font-bold text-neon-green mb-1">5,000+</div>
              <div className="text-gray-400 text-sm">Active Users</div>
            </div>
            <div className="hidden md:block w-px h-12 bg-gray-700" />
            <div className="text-center">
              <div className="text-4xl font-bold text-neon-green mb-1">100K+</div>
              <div className="text-gray-400 text-sm">Snippets Organized</div>
            </div>
            <div className="hidden md:block w-px h-12 bg-gray-700" />
            <div className="text-center">
              <div className="text-4xl font-bold text-neon-green mb-1">4.9/5</div>
              <div className="text-gray-400 text-sm">Average Rating</div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Testimonials;
