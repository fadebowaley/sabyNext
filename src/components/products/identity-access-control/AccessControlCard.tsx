'use client';

import { motion, useReducedMotion } from 'framer-motion';
import { BenefitCardData } from './identityAccessControlBenefits.constants';

interface AccessControlCardProps {
  benefit: BenefitCardData;
  delay?: number;
  index?: number;
  gridClasses?: string;
}

const getBackgroundColor = (bg: string) => {
  switch (bg) {
    case 'pink':
      return 'bg-pink-50';
    case 'blue':
      return 'bg-blue-50';
    case 'gray':
      return 'bg-gray-50';
    default:
      return 'bg-white';
  }
};

const getSizeClasses = (size: string, index: number, gridClasses?: string) => {
  // Use explicit grid classes if provided, otherwise use default sizing
  if (gridClasses) {
    return gridClasses;
  }
  
  switch (size) {
    case 'large':
      return 'lg:col-span-2';
    case 'tall':
      return 'lg:col-span-1 lg:row-span-2';
    case 'small':
      return 'lg:col-span-1';
    default:
      return '';
  }
};

export default function AccessControlCard({ benefit, delay = 0, index = 0, gridClasses }: AccessControlCardProps) {
  const prefersReducedMotion = useReducedMotion();

  const renderVisual = () => {
    switch (benefit.visualType) {
      case 'chart':
        return <ChartVisual data={benefit.visualData} />;
      case 'access-control':
        return <AccessControlVisual data={benefit.visualData} />;
      case 'roles':
        return <RolesVisual data={benefit.visualData} />;
      case 'bar-chart':
        return <BarChartVisual data={benefit.visualData} />;
      case 'security':
        return <SecurityVisual data={benefit.visualData} />;
      default:
        return null;
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: prefersReducedMotion ? 0 : 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
      whileHover={prefersReducedMotion ? {} : { y: -4, transition: { duration: 0.2 } }}
      className={`${getSizeClasses(benefit.size, index, gridClasses)} ${getBackgroundColor(benefit.background)} rounded-2xl p-5 md:p-6 flex flex-col shadow-sm border border-gray-100 ${
        benefit.size === 'tall' ? 'lg:min-h-[480px]' : ''
      }`}
    >
      <div className="mb-3">
        <h3 className="title-russo-h3 text-h3 max-lg:text-[22px] font-bold text-gray-900 mb-1.5">
          {benefit.title}
        </h3>
        <p className="text-body-sm text-gray-600 leading-relaxed">{benefit.description}</p>
      </div>
      <div className="flex-1 flex items-end mt-3">{renderVisual()}</div>
    </motion.div>
  );
}

// Chart Visual Component
function ChartVisual({ data }: { data: any }) {
  const maxValue = 500;
  const chartHeight = 100;

  return (
    <div className="w-full bg-white rounded-xl p-3 border border-gray-200 shadow-sm">
      <div className="mb-3">
        <h4 className="title-russo-h4 text-body-sm font-semibold text-gray-900 mb-1">{data.title}</h4>
        <p className="text-h3 max-lg:text-[22px] font-bold text-gray-900">{data.value}</p>
      </div>
      <div className="flex gap-1.5 mb-3">
        {data.tabs.map((tab: string, index: number) => (
          <button
            key={index}
            className={`px-2.5 py-0.5 rounded text-meta font-medium transition-colors ${
              tab === data.activeTab
                ? 'bg-gray-900 text-white'
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>
      <div className="relative h-24">
        {/* Chart Lines */}
        <svg className="absolute inset-0 w-full h-full" viewBox="0 0 200 100" preserveAspectRatio="none">
          {/* Teal line */}
          <polyline
            points="10,90 30,70 50,60 70,50 90,40 110,20 130,10"
            fill="none"
            stroke="#14b8a6"
            strokeWidth="2"
            className="opacity-80"
          />
          {/* Gray line */}
          <polyline
            points="10,85 30,75 50,65 70,55 90,45 110,25 130,15"
            fill="none"
            stroke="#4b5563"
            strokeWidth="2"
            className="opacity-60"
          />
        </svg>
        {/* Day labels */}
        <div className="absolute bottom-0 left-0 right-0 flex justify-between text-meta text-gray-500">
          {data.chartData.map((point: any, index: number) => (
            <span key={index}>{point.day}</span>
          ))}
        </div>
      </div>
    </div>
  );
}

// Access Control Visual Component
function AccessControlVisual({ data }: { data: any }) {
  return (
    <div className="w-full bg-white rounded-xl p-3 border border-gray-200 shadow-sm">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-1.5">
          <div className="w-6 h-6 bg-orange-500 rounded-lg flex items-center justify-center">
            <span className="text-white font-bold text-meta">S</span>
          </div>
          <div className="text-gray-900 font-bold text-body-sm">saby</div>
        </div>
        <div className="text-right">
          <div className="text-gray-700 text-meta">{data.email}</div>
          <div className="text-green-600 font-semibold text-body-sm">{data.role}</div>
        </div>
      </div>
      <div className="flex gap-1.5 mb-3 border-b border-gray-200">
        {data.tabs.map((tab: string, index: number) => (
          <button
            key={index}
            className={`pb-1.5 text-body-sm font-medium transition-colors ${
              tab === data.activeTab
                ? 'text-gray-900 border-b-2 border-gray-900'
                : 'text-gray-500'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>
      <div className="space-y-2.5 mb-3">
        <div>
          <label className="block text-gray-600 text-meta mb-1 uppercase">USER NAME</label>
          <input
            type="text"
            placeholder="Enter user name"
            className="w-full px-2.5 py-1.5 border border-gray-300 rounded-lg text-body-sm"
            readOnly
          />
        </div>
        <div>
          <label className="block text-gray-600 text-meta mb-1 uppercase">ACCESS LEVEL</label>
          <input
            type="text"
            placeholder={data.accessLevel}
            className="w-full px-2.5 py-1.5 border border-gray-300 rounded-lg text-body-sm"
            readOnly
          />
        </div>
      </div>
      <button className="w-full bg-red-500 text-white font-medium py-2 px-3 rounded-lg text-body-sm">
        Assign {data.accessLevel}
      </button>
    </div>
  );
}

// Roles Visual Component
function RolesVisual({ data }: { data: any }) {
  const roleColors = [
    'bg-purple-500',
    'bg-blue-600',
    'bg-red-500',
    'bg-blue-400',
    'bg-orange-500',
    'bg-gray-600',
  ];

  return (
    <div className="w-full grid grid-cols-3 gap-3">
      {data.roles.map((role: string, index: number) => (
        <div
          key={index}
          className={`${roleColors[index]} rounded-lg p-3 flex items-center justify-center aspect-square`}
        >
          <span className="text-white font-bold text-body-sm">{role.charAt(0)}</span>
        </div>
      ))}
    </div>
  );
}

// Bar Chart Visual Component
function BarChartVisual({ data }: { data: any }) {
  const maxValue = Math.max(...data.values);
  const maxHeight = 96;

  return (
    <div className="w-full bg-white rounded-xl p-3 border border-gray-200 shadow-sm">
      <div className="flex items-end justify-between gap-1.5 h-24 relative">
        {data.values.map((value: number, index: number) => {
          const height = (value / maxValue) * maxHeight;
          return (
            <div key={index} className="flex-1 flex flex-col items-center">
              <div
                className="w-full bg-teal-600 rounded-t relative"
                style={{ height: `${height}px` }}
              >
                <span className="absolute -top-6 left-1/2 -translate-x-1/2 text-meta font-semibold text-gray-900 whitespace-nowrap">
                  {value}%
                </span>
              </div>
              <span className="text-meta text-gray-500 mt-2">{data.labels[index]}</span>
            </div>
          );
        })}
        <div className="absolute top-0 left-0 right-0 h-0.5 bg-green-500 opacity-50"></div>
      </div>
    </div>
  );
}

// Security Visual Component
function SecurityVisual({ data }: { data: any }) {
  return (
    <div className="w-full bg-white rounded-xl p-3 border border-gray-200 shadow-sm relative">
      <div className="mb-3">
        <h4 className="title-russo-h4 text-body-sm font-bold text-gray-900 mb-1.5">{data.title}</h4>
        <p className="text-body-sm text-gray-600 leading-relaxed mb-3">{data.description}</p>
      </div>
      <div className="space-y-2.5">
        <label className="flex items-center gap-2 cursor-pointer">
          <input
            type="checkbox"
            checked={data.checked}
            readOnly
            className="w-4 h-4 text-pink-500 rounded border-gray-300"
          />
          <span className="text-body-sm text-gray-700">Set up 2FA</span>
        </label>
        <div>
          <label className="block text-body-sm text-gray-700 mb-2">
            {data.securityQuestion}
          </label>
          <select
            className="w-full px-2.5 py-1.5 border border-gray-300 rounded-lg text-body-sm bg-white"
            disabled
          >
            <option>{data.placeholder}</option>
          </select>
        </div>
      </div>
      <div className="absolute right-0 top-0 bottom-0 w-px bg-gray-200"></div>
    </div>
  );
}
