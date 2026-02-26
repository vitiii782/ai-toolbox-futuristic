/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{svelte,js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                neon: {
                    cyan: '#00f3ff',
                    pink: '#ff007f',
                    purple: '#b300ff',
                    green: '#39ff14',
                    yellow: '#ccff00',
                },
                void: {
                    900: '#020205',
                    800: '#070712',
                    700: '#0f0f24',
                }
            },
            fontFamily: {
                cyber: ['"Share Tech Mono"', 'monospace'],
                display: ['"Orbitron"', 'sans-serif'],
                sans: ['"Inter"', 'sans-serif'],
            },
            boxShadow: {
                'neon-cyan': '0 0 10px rgba(0, 243, 255, 0.5), 0 0 20px rgba(0, 243, 255, 0.3)',
                'neon-pink': '0 0 10px rgba(255, 0, 127, 0.5), 0 0 20px rgba(255, 0, 127, 0.3)',
                'neon-purple': '0 0 10px rgba(179, 0, 255, 0.5), 0 0 20px rgba(179, 0, 255, 0.3)',
                'hud': 'inset 0 0 20px rgba(0, 243, 255, 0.1), 0 0 15px rgba(0, 243, 255, 0.2)',
            },
            backgroundImage: {
                'grid-pattern': 'linear-gradient(to right, rgba(0, 243, 255, 0.1) 1px, transparent 1px), linear-gradient(to bottom, rgba(0, 243, 255, 0.1) 1px, transparent 1px)',
            },
            animation: {
                'scanline': 'scanline 8s linear infinite',
                'pulse-glow': 'pulse-glow 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
                'flicker': 'flicker 0.15s infinite',
            },
            keyframes: {
                scanline: {
                    '0%': { transform: 'translateY(-100%)' },
                    '100%': { transform: 'translateY(100vh)' }
                },
                'pulse-glow': {
                    '0%, 100%': { opacity: 1 },
                    '50%': { opacity: 0.5 },
                },
                flicker: {
                    '0%': { opacity: 0.95 },
                    '100%': { opacity: 0.85 }
                }
            }
        },
    },
    plugins: [],
}
