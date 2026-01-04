/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                primary: "#ffffff",      // Pure White
                secondary: "#f9fafb",    // Very light gray
                accent: "#cc3d3d",       // Muted red
                blackCloud: "#0a0a0b",   // New premium black cloud color
            },
            fontFamily: {
                handwriting: ['Caveat', 'cursive'],
            }
        },
    },
    plugins: [],
}
