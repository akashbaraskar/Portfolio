// import { motion } from 'framer-motion';
// import {
//   GraduationCap, Code, Layers, Brain, Award, Rocket,
// } from 'lucide-react';
// import { journey } from '../data/config';
// import { useInView } from '../hooks/useInView';

// const iconMap = {
//   GraduationCap,
//   Code,
//   Layers,
//   Brain,
//   Award,
//   Rocket,
// };

// export default function Journey({ theme }) {
//   const [ref, inView] = useInView({ threshold: 0.05 });
//   const isDark = theme === 'dark';

//   return (
//     <section
//       id="journey"
//       className={`py-24 lg:py-32 ${isDark ? 'bg-dark-surface' : 'bg-light-surface'}`}
//       aria-labelledby="journey-heading"
//     >
//       <div className="section-container">
//         <motion.div
//           ref={ref}
//           initial={{ opacity: 0, y: 30 }}
//           animate={inView ? { opacity: 1, y: 0 } : {}}
//           transition={{ duration: 0.6 }}
//         >
//           {/* Header */}
//           <div className="mb-16 text-center">
//             <p className="section-label justify-center">
//               <span className="w-8 h-px bg-accent inline-block" />
//               Timeline
//               <span className="w-8 h-px bg-accent inline-block" />
//             </p>
//             <h2 id="journey-heading" className="section-title mb-4">
//               My Journey So Far
//             </h2>
//             <p className={`max-w-xl mx-auto text-base ${isDark ? 'text-dark-muted' : 'text-light-muted'}`}>
//               A timeline of education milestones and development achievements.
//             </p>
//           </div>

//           {/* Timeline */}
//           <div className="relative max-w-3xl mx-auto">
//             {/* Vertical line */}
//             <div
//               className={`absolute left-8 top-0 bottom-0 w-px ${isDark ? 'bg-dark-border' : 'bg-light-border'}`}
//               aria-hidden="true"
//             />

//             <div className="space-y-2">
//               {journey.map((item, i) => {
//                 const Icon = iconMap[item.icon] || Code;
//                 return (
//                   <motion.div
//                     key={i}
//                     initial={{ opacity: 0, x: -20 }}
//                     whileInView={{ opacity: 1, x: 0 }}
//                     viewport={{ once: true, margin: '-50px' }}
//                     transition={{ delay: i * 0.1, duration: 0.5 }}
//                     className="flex gap-6 pb-8 last:pb-0"
//                   >
//                     {/* Icon node */}
//                     <div className="flex-shrink-0 relative z-10">
//                       <div
//                         className="w-16 h-16 rounded-2xl border-2 flex items-center justify-center"
//                         style={{
//                           borderColor: '#6366f1' + '40',
//                           background: isDark ? '#111118' : '#ffffff',
//                         }}
//                       >
//                         <div className="w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center">
//                           <Icon size={20} className="text-accent" />
//                         </div>
//                       </div>
//                     </div>

//                     {/* Content */}
//                     <div
//                       className={`flex-1 p-5 rounded-2xl border mt-2 ${
//                         isDark
//                           ? 'bg-dark-card border-dark-border hover:border-accent/30'
//                           : 'bg-light-card border-light-border hover:border-accent/30'
//                       } transition-colors duration-200`}
//                     >
//                       <div className="flex items-start justify-between gap-3 mb-2">
//                         <h3 className={`font-semibold ${isDark ? 'text-dark-text' : 'text-light-text'}`}>
//                           {item.title}
//                         </h3>
//                         <span className="flex-shrink-0 text-xs font-mono font-semibold text-accent bg-accent/10 px-2.5 py-1 rounded-lg">
//                           {item.year}
//                         </span>
//                       </div>
//                       <p className={`text-sm leading-relaxed ${isDark ? 'text-dark-muted' : 'text-light-muted'}`}>
//                         {item.description}
//                       </p>
//                     </div>
//                   </motion.div>
//                 );
//               })}
//             </div>
//           </div>
//         </motion.div>
//       </div>
//     </section>
//   );
// }
