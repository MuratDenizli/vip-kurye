'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Menu, X, ChevronDown } from 'lucide-react'
import { services } from '@/data/services'

export default function MobileMenu() {
  const [isOpen, setIsOpen] = useState(false)
  const [servicesOpen, setServicesOpen] = useState(false)

  return (
    <div className="lg:hidden">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="p-2 text-white"
        aria-label={isOpen ? 'Menuyu kapat' : 'Menuyu ac'}
      >
        {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
      </button>

      {isOpen && (
        <div className="absolute left-0 right-0 top-full border-t border-neutral-700 bg-primary shadow-xl">
          <nav className="flex flex-col">
            <Link
              href="/"
              onClick={() => setIsOpen(false)}
              className="border-b border-neutral-700 px-6 py-4 text-white hover:bg-neutral-900"
            >
              Ana Sayfa
            </Link>
            <div>
              <button
                onClick={() => setServicesOpen(!servicesOpen)}
                className="flex w-full items-center justify-between border-b border-neutral-700 px-6 py-4 text-white hover:bg-neutral-900"
              >
                Hizmetler
                <ChevronDown
                  className={`h-4 w-4 transition-transform ${servicesOpen ? 'rotate-180' : ''}`}
                />
              </button>
              {servicesOpen && (
                <div className="bg-neutral-900">
                  {services.map((service) => (
                    <Link
                      key={service.slug}
                      href={`/${service.slug}`}
                      onClick={() => setIsOpen(false)}
                      className="block border-b border-neutral-700 px-8 py-3 text-sm text-neutral-400 hover:text-accent"
                    >
                      {service.shortTitle}
                    </Link>
                  ))}
                </div>
              )}
            </div>
            <Link
              href="/blog"
              onClick={() => setIsOpen(false)}
              className="border-b border-neutral-700 px-6 py-4 text-white hover:bg-neutral-900"
            >
              Blog
            </Link>
          </nav>
        </div>
      )}
    </div>
  )
}
