// components/MobileNavMenu.js
import React from 'react';
import { Dialog, Disclosure } from '@headlessui/react';
import {
    XMarkIcon,
} from '@heroicons/react/24/outline'
import clsx from 'clsx';
import LogoBlue from "../components/logo-horizontal-blue.svg"
import { ChevronDownIcon } from '@heroicons/react/20/solid'


const MobileNavMenu = ({ isOpen, onClose, products, callsToAction }) => (
  <Dialog as="div" className="lg:hidden" open={isOpen} onClose={onClose}>
    <div className="fixed inset-0 z-10" />
    <Dialog.Panel className="fixed inset-y-0 right-0 z-10 w-full overflow-y-auto bg-white px-32px py-32px sm:max-w-sm sm:ring-1 sm:ring-gray-900/10">
      <div className="flex items-center justify-between">
        <a href="/" className="-m-1.5 p-1.5">
          <span className="sr-only">Relay Hawk</span>
          <LogoBlue className="h-8 w-auto" />
        </a>
        <button
          type="button"
          className="-m-2.5 rounded-md p-2.5 text-gray-700"
          onClick={onClose}
        >
          <span className="sr-only">Close menu</span>
          <XMarkIcon className="h-6 w-6" aria-hidden="true" />
        </button>
      </div>

      <div className="mt-6 flow-root">
        <div className="-my-6 divide-y divide-gray-500/10">
          <div className="space-y-2 py-6">
            <Disclosure as="div" className="-mx-3">
              {({ open }) => (
                <>
                  <Disclosure.Button className="flex w-full items-center justify-between rounded-lg py-2 pl-3 pr-3.5 text-base font-semibold leading-7 text-gray-900 hover:bg-gray-50">
                    Product
                    <ChevronDownIcon
                      className={clsx(open ? 'rotate-180' : '', 'h-5 w-5 flex-none')}
                      aria-hidden="true"
                    />
                  </Disclosure.Button>
                  <Disclosure.Panel className="mt-2 space-y-2">
                    {[...products, ...callsToAction].map((item) => (
                      <Disclosure.Button
                        key={item.name}
                        as="a"
                        href={item.href}
                        className="block rounded-lg py-2 pl-6 pr-3 text-sm font-semibold leading-7 text-gray-900 hover:bg-gray-50"
                      >
                        {item.name}
                      </Disclosure.Button>
                    ))}
                  </Disclosure.Panel>
                </>
              )}
            </Disclosure>

            <a
              href="/blog"
              className="-mx-3 block rounded-lg px-3 py-2 text-base font-semibold leading-7 text-gray-900 hover:bg-gray-50"
            >
              Blog
            </a>
          </div>
          <div className="py-6">
            <a
              href="https://app.relayhawk.com/login"
              className="-mx-3 block rounded-lg px-3 py-2.5 text-base font-semibold leading-7 text-gray-900 hover:bg-gray-50"
            >
              Log in
            </a>
            <a
              href="https://app.relayhawk.com/signup"
              className="-mx-3 block rounded-lg px-3 py-2.5 text-base font-semibold leading-7 text-gray-900 hover:bg-gray-50"
            >
              Sign up
            </a>
          </div>
        </div>
      </div>
    </Dialog.Panel>
  </Dialog>
);

export default MobileNavMenu;