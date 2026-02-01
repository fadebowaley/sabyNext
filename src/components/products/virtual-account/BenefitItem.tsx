'use client';

import { motion, useReducedMotion } from 'framer-motion';
import { CheckCircle2, Layers, ArrowLeftRight, Calendar, Wallet, DollarSign } from 'lucide-react';

interface BenefitItemProps {
  title: string;
  description: string;
  icon: string;
  delay?: number;
}

const iconMap = {
  check: CheckCircle2,
  accounts: Layers,
  reconcile: ArrowLeftRight,
  settlement: Calendar,
  cash: Wallet,
  fees: DollarSign,
};

export default function BenefitItem({ title, description, icon, delay = 0 }: BenefitItemProps) {
  const prefersReducedMotion = useReducedMotion();
  const IconComponent = iconMap[icon as keyof typeof iconMap] || CheckCircle2;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.5, delay, ease: [0.22, 1, 0.36, 1] }}
      whileHover={prefersReducedMotion ? {} : { y: -2, transition: { duration: 0.2 } }}
      className="group"
    >
      <div className="flex gap-4">
        {/* Green Icon Badge */}
        <div className="flex-shrink-0">
          <div className="w-12 h-12 rounded-xl bg-green-100 flex items-center justify-center">
            <IconComponent className="w-6 h-6 text-green-600" />
          </div>
        </div>

        {/* Content */}
        <div className="flex-1">
          <h3 className="title-russo-h3 text-h3 max-lg:text-[20px] text-gray-900 mb-2 group-hover:text-teal-600 transition-colors">
            {title}
          </h3>
          <p className="text-body max-lg:text-body-sm text-gray-600">{description}</p>
        </div>
      </div>
    </motion.div>
  );
}
