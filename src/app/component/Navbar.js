"use client"
import { Disclosure, Menu } from '@headlessui/react'
import { Bars3Icon, XMarkIcon, BellIcon } from '@heroicons/react/24/outline'

const navigation = [
  { name: 'Home', href: '#', current: true },
  { name: 'About', href: '#about', current: false },
  { name: 'Services', href: '#services', current: false },
  { name: 'Gallery', href: '#gallery', current: false },
  { name: 'Contact', href: '#contact', current: false },
]

function classNames(...classes) {
  return classes.filter(Boolean).join(' ')
}

export default function Navbar() {
  return (
    <Disclosure as="nav" className="fixed w-full z-50 bg-black/60 backdrop-blur-md shadow-lg">
      {({ open }) => (
        <>
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex h-20 items-center justify-between">
              
              {/* LOGO */}
              <div className="flex-shrink-0 flex items-center">
                <img
                  className="h-10 w-auto"
                  src="https://tailwindcss.com/plus-assets/img/logos/mark.svg?color=indigo&shade=500"
                  alt="Logo"
                />
              </div>

              {/* DESKTOP NAV */}
              <div className="hidden sm:flex sm:items-center sm:space-x-6">
                {navigation.map((item) => (
                  <a
                    key={item.name}
                    href={item.href}
                    className={classNames(
                      item.current
                        ? 'text-white border-b-2 border-indigo-500'
                        : 'text-gray-300 hover:text-white hover:border-b-2 hover:border-indigo-500 transition-all',
                      'px-3 py-2 text-lg font-medium'
                    )}
                  >
                    {item.name}
                  </a>
                ))}
              </div>

              {/* RIGHT ICONS */}
              <div className="flex items-center space-x-4">
                

                <Menu as="div" className="relative">
                  
                  <Menu.Items className="absolute right-0 mt-2 w-48 rounded-xl bg-black/80 backdrop-blur-md shadow-lg py-2 text-white">
                    <Menu.Item>
                      {({ active }) => (
                        <a
                          href="#"
                          className={`block px-4 py-2 text-sm ${
                            active ? 'bg-white/10 rounded-md' : ''
                          }`}
                        >
                          Your Profile
                        </a>
                      )}
                    </Menu.Item>
                    <Menu.Item>
                      {({ active }) => (
                        <a
                          href="#"
                          className={`block px-4 py-2 text-sm ${
                            active ? 'bg-white/10 rounded-md' : ''
                          }`}
                        >
                          Settings
                        </a>
                      )}
                    </Menu.Item>
                    <Menu.Item>
                      {({ active }) => (
                        <a
                          href="#"
                          className={`block px-4 py-2 text-sm ${
                            active ? 'bg-white/10 rounded-md' : ''
                          }`}
                        >
                          Sign Out
                        </a>
                      )}
                    </Menu.Item>
                  </Menu.Items>
                </Menu>
              </div>

              {/* MOBILE MENU BUTTON */}
              <div className="sm:hidden">
                <Disclosure.Button className="inline-flex items-center justify-center rounded-md p-2 text-gray-300 hover:text-white hover:bg-white/10 transition">
                  <span className="sr-only">Open main menu</span>
                  {open ? (
                    <XMarkIcon className="block h-6 w-6" aria-hidden="true" />
                  ) : (
                    <Bars3Icon className="block h-6 w-6" aria-hidden="true" />
                  )}
                </Disclosure.Button>
              </div>
            </div>
          </div>

          {/* MOBILE NAV */}
          <Disclosure.Panel className="sm:hidden bg-black/70 backdrop-blur-md">
            <div className="space-y-1 px-2 pt-2 pb-3">
              {navigation.map((item) => (
                <Disclosure.Button
                  key={item.name}
                  as="a"
                  href={item.href}
                  className={classNames(
                    item.current
                      ? 'bg-indigo-500 text-white'
                      : 'text-gray-300 hover:bg-white/10 hover:text-white',
                    'block rounded-md px-3 py-2 text-base font-medium'
                  )}
                >
                  {item.name}
                </Disclosure.Button>
              ))}
            </div>
          </Disclosure.Panel>
        </>
      )}
    </Disclosure>
  )
}