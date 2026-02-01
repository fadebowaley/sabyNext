'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { MenuItem, productsItems, useCasesItems, developersItems, dropdownConfigs } from '@/data/navigation-menu';

interface NavigationBarProps {
  onJoinClick?: () => void;
}

export default function NavigationBar({ onJoinClick }: NavigationBarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeMobileSubmenu, setActiveMobileSubmenu] = useState<string | null>(null);
  const [clickedDropdown, setClickedDropdown] = useState<string | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleJoinClick = () => {
    if (onJoinClick) {
      onJoinClick();
    }
    setIsMobileMenuOpen(false);
    setActiveMobileSubmenu(null);
  };

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
    setActiveMobileSubmenu(null);
  };

  const renderDropdownItem = (item: MenuItem, index: number, showExternalIcon: boolean = false) => (
    <Link
      key={index}
      href={item.href}
      target={item.external ? '_blank' : '_self'}
      rel={item.external ? 'noreferrer' : undefined}
      className="group relative flex justify-start items-start self-start gap-2 px-2.5 py-1 rounded-xl transition-all duration-200 ease-out cursor-pointer bg-white hover:bg-gray-100 hover:shadow-sm"
      onClick={() => {
        setClickedDropdown(null);
        closeMobileMenu();
      }}
    >
      {/* Icon with background treatment */}
      <div className="flex-shrink-0 w-14 h-14 rounded-lg bg-gray-50 flex items-center justify-center transition-colors duration-200">
        <img
          src={item.icon}
          alt={`${item.name} icon`}
          className="w-10 h-10"
        />
      </div>
      <div className="min-w-0 flex-1 overflow-hidden">
        <h4 className="font-semibold text-[14px] md:text-[15px] leading-tight text-gray-900 group-hover:text-blue-700 transition-colors duration-200 mb-0.5">{item.name}</h4>
        <p className="nav-menu-text font-normal text-xs leading-tight text-gray-600">{item.description}</p>
        {showExternalIcon && item.external && (
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="12"
            height="12"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="text-gray-400 flex-shrink-0 group-hover:text-blue-600 transition-colors duration-200 mt-0.5"
          >
            <path d="M15 3h6v6"></path>
            <path d="M10 14 21 3"></path>
            <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path>
          </svg>
        )}
      </div>
    </Link>
  );

  const renderDropdownColumn = (title: string, labels: string[], items: MenuItem[], showExternalIcon: boolean = false) => {
    const isProducts = title === 'Products';
    const isUseCases = title === 'Use-Cases';
    const isDevelopers = title === 'Developers';
    
    const getDescription = () => {
      if (isProducts) {
        return 'Explore a simple way to handle payments for your business. Our solution makes it easy for businesses to make sales, get paid, and protect earnings.';
      }
      if (isUseCases) {
        return 'Discover how organizations of all sizes use our platform to streamline operations, improve compliance, and drive growth across different industries and use cases.';
      }
      if (isDevelopers) {
        return 'Build powerful integrations with our comprehensive developer tools. Access APIs, SDKs, documentation, and resources to customize Saby for your organization.';
      }
      return null;
    };

    const description = getDescription();
    
    return (
      <div className="grid grid-cols-[1fr_2fr] gap-3 h-full">
        {/* First Column - Title and Description/Labels */}
        <div className="flex flex-col justify-start">
          <h3 className={`${isProducts || isUseCases || isDevelopers ? 'title-russo-h3' : ''} font-bold text-xl mb-2 text-text leading-tight whitespace-nowrap`}>{title}</h3>
          {description ? (
            <p className="nav-menu-text text-sm text-text/70 leading-relaxed pr-4">
              {description}
            </p>
          ) : (
            <div className="flex flex-col gap-0.5 text-sm text-text/70">
              {labels.map((label, index) => (
                <span key={index} className="leading-snug whitespace-nowrap hover:text-text cursor-pointer transition-colors duration-200">{label}</span>
              ))}
            </div>
          )}
        </div>
        {/* Items - 3 Columns */}
        <div className="grid grid-cols-3 gap-2 h-fit">
          {items.map((item, index) => renderDropdownItem(item, index, showExternalIcon))}
        </div>
      </div>
    );
  };

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as HTMLElement;
      // Check if click is outside dropdown container and not on a dropdown trigger button
      if (
        clickedDropdown &&
        !target.closest('.dropdown-container') &&
        !target.closest('.dropdown-trigger')
      ) {
        setClickedDropdown(null);
      }
    };

    if (clickedDropdown) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [clickedDropdown]);

  return (
    <nav className="nav-menu top-0 z-50 fixed bg-white shadow-[0px_1.5px_1.5px_0px_rgba(0,0,0,0.10)] w-svw">
      {/* Desktop Navigation */}
      <div className="w-full flex-row px-4 md:px-8 bg-white hidden lg:block relative">
        <div className="w-full max-w-[1241px] mx-auto flex justify-between items-center gap-4 py-3 text-sm">
          {/* Logo */}
          <Link href="/" className="mt-0.5">
            <img
              src="/assets/logos/logo.svg"
              alt="Saby Logo"
              className="min-w-[7.5rem] cursor-pointer"
            />
          </Link>

          {/* Navigation Links */}
          <div className="flex items-center gap-8">
            {/* Products - Dropdown */}
            <div className="group flex items-center self-stretch -my-7 w-fit cursor-pointer relative">
              <button
                onClick={() => setClickedDropdown(clickedDropdown === 'products' ? null : 'products')}
                className="dropdown-trigger flex items-center w-fit whitespace-nowrap"
              >
                Products
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className={`lucide lucide-chevron-down transition-transform ${clickedDropdown === 'products' ? 'rotate-180' : ''}`}
                >
                  <path d="m6 9 6 6 6-6"></path>
                </svg>
              </button>
            </div>

            {/* Use-Cases - Dropdown */}
            <div className="group flex items-center self-stretch -my-7 w-fit cursor-pointer relative">
              <button
                onClick={() => setClickedDropdown(clickedDropdown === 'use-cases' ? null : 'use-cases')}
                className="dropdown-trigger flex items-center w-fit whitespace-nowrap"
              >
                Use-Cases
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className={`lucide lucide-chevron-down transition-transform ${clickedDropdown === 'use-cases' ? 'rotate-180' : ''}`}
                >
                  <path d="m6 9 6 6 6-6"></path>
                </svg>
              </button>
            </div>

            {/* Developers - Dropdown */}
            <div className="group flex items-center self-stretch -my-7 w-fit cursor-pointer relative">
              <button
                onClick={() => setClickedDropdown(clickedDropdown === 'developers' ? null : 'developers')}
                className="dropdown-trigger flex items-center w-fit whitespace-nowrap"
              >
                Developers
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className={`lucide lucide-chevron-down transition-transform ${clickedDropdown === 'developers' ? 'rotate-180' : ''}`}
                >
                  <path d="m6 9 6 6 6-6"></path>
                </svg>
              </button>
            </div>

            {/* Pricing - Link with hover effect */}
            <Link
              href="/pricing"
              className="hover:after:origin-left hover:after:scale-x-100 after:content-[''] after:absolute after:inset-0 after:top-auto after:-bottom-1 after:h-0.5 after:w-full after:bg-text after:z-10 after:origin-right after:scale-x-0 after:transition-transform after:duration-300 after:ease-out cursor-pointer relative whitespace-nowrap"
            >
              Pricing
            </Link>

            {/* Support - Link with hover effect */}
            <Link
              href="/support"
              className="hover:after:origin-left hover:after:scale-x-100 after:content-[''] after:absolute after:inset-0 after:top-auto after:-bottom-1 after:h-0.5 after:w-full after:bg-text after:z-10 after:origin-right after:scale-x-0 after:transition-transform after:duration-300 after:ease-out cursor-pointer relative whitespace-nowrap"
            >
              Support
            </Link>
          </div>

          {/* Action Buttons */}
          <div className="flex justify-end items-center gap-4">
            <Link
              href="https://dashboard.saby.ai/auth/sign-in"
              target="_blank"
              className="flex items-center justify-center gap-1 py-2.5 px-4 text-center rounded-md outline-none bg-transparent border border-text text-text hover:bg-black/5"
            >
              Login
            </Link>
            <Link
              href="https://dashboard.saby.ai/auth/sign-up"
              target="_blank"
              className="flex items-center justify-center gap-1 bg-primary hover:bg-primaryHover py-2.5 px-4 text-textWhite text-center rounded-md outline-none whitespace-nowrap"
            >
              Create an account
            </Link>
          </div>

          {/* Shared Dropdown Container */}
          {clickedDropdown && (
            <div
              className="dropdown-container top-[calc(100%-3px)] left-0 z-10 absolute grid transition-all duration-300 ease-out bg-white shadow-[0_4px_6px_-1px_rgba(0,0,0,0.1),0_2px_4px_-1px_rgba(0,0,0,0.06)] border-t border-gray-100 px-4 md:px-8 w-full min-w-[100vw] overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="max-w-[1241px] mx-auto w-full transition-all py-4 min-h-[320px] duration-300 ease-out bg-white">
                {clickedDropdown && dropdownConfigs[clickedDropdown] && renderDropdownColumn(
                  dropdownConfigs[clickedDropdown].title,
                  dropdownConfigs[clickedDropdown].labels,
                  dropdownConfigs[clickedDropdown].items,
                  dropdownConfigs[clickedDropdown].showExternalIcon
                )}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Mobile Navigation */}
      <div className="w-full flex flex-row bg-white px-4 md:px-8 lg:hidden">
        <div
          className={`w-full max-w-[1241px] mx-auto grid transition-all duration-300 ease-out content-start min-h-0 ${
            isMobileMenuOpen ? 'grid-rows-[auto_1fr]' : 'grid-rows-[auto_0fr]'
          }`}
        >
          {/* Mobile Header */}
          <div className="flex justify-between items-center gap-4 bg-white py-3 transition-all duration-300">
            <Link href="/" className="mt-0.5" onClick={closeMobileMenu}>
              <img
                src="/assets/logos/logo.svg"
                alt="Saby Logo"
                className="min-w-[7.5rem] cursor-pointer"
              />
            </Link>
            <button
              onClick={() => {
                setIsMobileMenuOpen(!isMobileMenuOpen);
                if (isMobileMenuOpen) {
                  setActiveMobileSubmenu(null);
                }
              }}
              aria-label="Toggle menu"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="lucide lucide-menu"
              >
                {isMobileMenuOpen ? (
                  <>
                    <line x1="18" x2="6" y1="6" y2="18"></line>
                    <line x1="6" x2="18" y1="6" y2="18"></line>
                  </>
                ) : (
                  <>
                    <line x1="4" x2="20" y1="12" y2="12"></line>
                    <line x1="4" x2="20" y1="6" y2="6"></line>
                    <line x1="4" x2="20" y1="18" y2="18"></line>
                  </>
                )}
              </svg>
            </button>
          </div>

          {/* Mobile Menu Content */}
          <div className="relative h-full content-start overflow-hidden grid transition-all ease-out duration-300">
            {/* Products Submenu */}
            {activeMobileSubmenu === 'products' ? (
              <div className="absolute z-10 inset-0 grid content-start overflow-auto bg-white transition-all duration-300 ease-out">
          <button
                  className="flex items-center gap-1 -ml-1 px-0 py-4"
                  onClick={() => setActiveMobileSubmenu(null)}
          >
            <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="15"
                    height="15"
                    viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="lucide lucide-chevron-left p-0"
                  >
                    <path d="m15 18-6-6 6-6"></path>
                  </svg>
                  Products
                </button>
                <div className="grid w-full gap-1">
                  {productsItems.map((item, index) => renderDropdownItem(item, index))}
                </div>
              </div>
            ) : activeMobileSubmenu === 'use-cases' ? (
              <div className="absolute z-10 inset-0 grid content-start overflow-auto bg-white transition-all duration-300 ease-out">
                <button
                  className="flex items-center gap-1 -ml-1 px-0 py-4"
                  onClick={() => setActiveMobileSubmenu(null)}
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="15"
                    height="15"
              viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="lucide lucide-chevron-left p-0"
                  >
                    <path d="m15 18-6-6 6-6"></path>
                  </svg>
                  Use-Cases
                </button>
                <div className="grid w-full gap-1">
                  {useCasesItems.map((item, index) => (
                    <Link
                      key={index}
                      href={item.href}
                      target={item.external ? '_blank' : '_self'}
                      rel={item.external ? 'noreferrer' : undefined}
                      className="group relative flex justify-start items-start self-start gap-2 px-2.5 py-1 rounded-xl transition-all duration-200 ease-out cursor-pointer bg-white hover:bg-gray-100 hover:shadow-sm"
                      onClick={closeMobileMenu}
                    >
                      <div className="flex-shrink-0 w-14 h-14 rounded-lg bg-gray-50 flex items-center justify-center transition-colors duration-200">
                        <img
                          src={item.icon}
                          alt={`${item.name} icon`}
                          className="w-10 h-10"
                        />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h4 className="font-semibold text-[14px] md:text-[15px] leading-tight text-gray-900 group-hover:text-blue-700 transition-colors duration-200 mb-0.5">{item.name}</h4>
                        <p className="nav-menu-text font-normal text-xs leading-tight text-gray-600">{item.description}</p>
                        {item.external && (
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            width="12"
                            height="12"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            className="text-gray-400 flex-shrink-0 group-hover:text-blue-600 transition-colors duration-200 mt-0.5"
                          >
                            <path d="M15 3h6v6"></path>
                            <path d="M10 14 21 3"></path>
                            <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path>
                          </svg>
                        )}
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            ) : activeMobileSubmenu === 'developers' ? (
              <div className="absolute z-10 inset-0 grid content-start overflow-auto bg-white transition-all duration-300 ease-out">
                <button
                  className="flex items-center gap-1 -ml-1 px-0 py-4"
                  onClick={() => setActiveMobileSubmenu(null)}
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="15"
                    height="15"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                    className="lucide lucide-chevron-left p-0"
                  >
                    <path d="m15 18-6-6 6-6"></path>
                  </svg>
                  Developers
                </button>
                <div className="grid w-full gap-1">
                  {developersItems.map((item, index) => (
                    <Link
                      key={index}
                      href={item.href}
                      target={item.external ? '_blank' : '_self'}
                      rel={item.external ? 'noreferrer' : undefined}
                      className="group relative flex justify-start items-start self-start gap-2 px-2.5 py-1 rounded-xl transition-all duration-200 ease-out cursor-pointer bg-white hover:bg-gray-100 hover:shadow-sm"
                      onClick={closeMobileMenu}
                    >
                      <div className="flex-shrink-0 w-14 h-14 rounded-lg bg-gray-50 flex items-center justify-center transition-colors duration-200">
                        <img
                          src={item.icon}
                          alt={`${item.name} icon`}
                          className="w-10 h-10"
                        />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h4 className="font-semibold text-[14px] md:text-[15px] leading-tight text-gray-900 group-hover:text-blue-700 transition-colors duration-200 mb-0.5">{item.name}</h4>
                        <p className="nav-menu-text font-normal text-xs leading-tight text-gray-600">{item.description}</p>
                        {item.external && (
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            width="12"
                            height="12"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            className="text-gray-400 flex-shrink-0 group-hover:text-blue-600 transition-colors duration-200 mt-0.5"
                          >
                            <path d="M15 3h6v6"></path>
                            <path d="M10 14 21 3"></path>
                            <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path>
                          </svg>
                        )}
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            ) : (
              <div className="grid w-full">
                <div
                  className="grid h-full border-b font-medium text-lg last:border-b-0 cursor-pointer"
                  onClick={() => setActiveMobileSubmenu('products')}
                >
                  <button className="flex items-center gap-2 py-4">
                    Products
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="15"
                      height="15"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                      className="lucide lucide-chevron-right"
                    >
                      <path d="m9 18 6-6-6-6"></path>
            </svg>
          </button>
        </div>
                <div
                  className="grid h-full border-b font-medium text-lg last:border-b-0 cursor-pointer"
                  onClick={() => setActiveMobileSubmenu('use-cases')}
                >
                  <button className="flex items-center gap-2 py-4">
                    Use-Cases
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="15"
                      height="15"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="lucide lucide-chevron-right"
                    >
                      <path d="m9 18 6-6-6-6"></path>
                    </svg>
              </button>
                </div>
                <div
                  className="grid h-full border-b font-medium text-lg last:border-b-0 cursor-pointer"
                  onClick={() => setActiveMobileSubmenu('developers')}
                >
                  <button className="flex items-center gap-2 py-4">
                    Developers
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="15"
                      height="15"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="lucide lucide-chevron-right"
                    >
                      <path d="m9 18 6-6-6-6"></path>
                    </svg>
              </button>
            </div>
                <Link
                  href="/pricing"
                  className="relative py-4 border-b font-medium text-lg last:border-b-0 cursor-pointer"
                  onClick={closeMobileMenu}
                >
                  Pricing
                </Link>
                <Link
                  href="/support"
                  className="relative py-4 border-b font-medium text-lg last:border-b-0 cursor-pointer"
                  onClick={closeMobileMenu}
                >
                  Support
                </Link>
                <div className="flex flex-col gap-3 p-4 border-t border-gray-200 mt-4">
                  <Link
                    href="https://dashboard.saby.ai/auth/sign-in"
                    target="_blank"
                    className="flex items-center justify-center gap-1 py-2.5 px-4 text-center rounded-md bg-transparent border border-text text-text hover:bg-black/5"
                    onClick={closeMobileMenu}
                  >
                    Login
                  </Link>
                  <Link
                    href="https://dashboard.saby.ai/auth/sign-up"
                    target="_blank"
                    className="flex items-center justify-center gap-1 bg-primary hover:bg-primaryHover py-2.5 px-4 text-textWhite text-center rounded-md whitespace-nowrap h-[46px]"
                    onClick={closeMobileMenu}
                  >
                    Create an account
                  </Link>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}
