/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        'rh-blue-900': '#04122F',
        'rh-blue-800': '#062247',
        'rh-blue-700': '#08355E',
        'rh-blue-600': '#0A4276',
        'rh-blue-500': '#0C5394',
        'rh-blue-400': '#429DF0',
        'rh-blue-300': '#71B5F4',
        'rh-blue-200': '#AAD3F8',
        'rh-blue-100': '#AAD3F8',
        'rh-neutral-900': '#161A1D',
        'rh-neutral-800': '#2B333B',
        'rh-neutral-700': '#576775',
        'rh-neutral-600': '#6C8093',
        'rh-neutral-500': '#879AAB',
        'rh-neutral-400': '#A3B4C3',
        'rh-neutral-300': '#CFD9E3',
        'rh-neutral-200': '#F2F5F7',
        'rh-neutral-100': '#FCFCFD',
        'rh-red-900': '#330000',
        'rh-red-800': '#4B0202',
        'rh-red-700': '#8A0F0F',
        'rh-red-600': '#BA1C1C',
        'rh-red-500': '#D22D2D',
        'rh-red-400': '#E14747',
        'rh-red-300': '#F28C8C',
        'rh-red-200': '#F28C8C',
        'rh-red-100': '#FFFAFA',
      },
      spacing: {
        '4px': '4px',
        '8px': '8px',
        '12px': '12px',
        '16px': '16px',
        '24px': '24px',
        '32px': '32px',
        '48px': '48px',
        '64px': '64px',
        '96px': '96px',
        '128px': '128px',
        '192px': '192px',
      }
    },
  },
  plugins: [
    require('@tailwindcss/forms'),
  ],
}

