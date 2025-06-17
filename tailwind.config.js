const config = {
    content: ['./app/**/*.{js,ts,jsx,tsx}', './components/**/*.{js,ts,jsx,tsx}'],
    theme: {
        extend: {
            colors: {
                primary: '#f9f9f9',
                'text-primary': '#151317',
                'accent-primary': '#4831d4',
                'accent-secondary': '#ccf381',
            },
            fontFamily: {
                futura: ['Josefin Sans', 'sans-serif'],
            },
        },
    },
    plugins: [],
};

export default config;
