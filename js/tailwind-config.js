tailwind.config = {
    theme: {
        extend: {
            colors: {
                navy: { 
                    DEFAULT: '#16395f', 
                    dark: '#0f2c4a', 
                    light: '#234e7c' 
                },
                gold: { 
                    DEFAULT: '#d6a63a', 
                    dark: '#a67c1e', 
                    soft: '#fbf3df' 
                },
                parchment: { 
                    DEFAULT: '#faf7f0', 
                    dark: '#efe7d6' 
                },
                wood: { 
                    DEFAULT: '#5b3a1e', 
                    light: '#8a6a1f' 
                },
                peach: { 
                    DEFAULT: '#fde3d4', 
                    hover: '#fbd3bc' 
                }
            },

            fontFamily: {
                sans: ['Inter', 'system-ui', 'sans-serif'],
                serif: ['"Playfair Display"', 'Georgia', 'serif'],
                mono: ['"JetBrains Mono"', 'monospace']
            }
        }
    }
};
