import Link from 'next/link'

export default function SimpleFooter() {
  return (
    <footer className="bg-rh-blue-900">
      <div className="mx-auto max-w-7xl px-6 py-16px lg:px-8">
        <div className="flex justify-between items-center">
          <div className="flex space-x-24px text-sm text-white">
            <Link href="/legal/privacy-policy" className="hover:text-rh-neutral-300">
              Privacy Policy
            </Link>
            <Link href="/legal/terms-of-service" className="hover:text-rh-neutral-300">
              Terms of Service
            </Link>
          </div>
          <p className="text-sm text-white">
            &copy; {new Date().getFullYear()} Relay Hawk. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
} 