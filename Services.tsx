@import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600&family=Playfair+Display:ital,wght@0,400..900;1,400..900&display=swap');
@import "tailwindcss";

@theme {
  --font-sans: "Inter", ui-sans-serif, system-ui, sans-serif;
  --font-serif: "Playfair Display", serif;
  
  --color-gold: #D4AF37;
  --color-gold-light: #F4D03F;
  --color-royal-green: #0A1F1C;
  --color-warm-gray: #1A1A1A;
  --color-soft-white: #F9F7F2;
}

@layer base {
  body {
    @apply bg-soft-white text-royal-green font-sans;
  }
  
  h1, h2, h3, h4 {
    @apply font-serif;
  }
}

.luxury-gradient {
  background: linear-gradient(135deg, #0A1F1C 0%, #162E2A 100%);
}

.cinematic-overlay {
  background: linear-gradient(to bottom, rgba(10, 31, 28, 0.3) 0%, rgba(10, 31, 28, 0.8) 100%);
}

.gold-border {
  border-image: linear-gradient(to right, #D4AF37, #F4D03F) 1;
}
