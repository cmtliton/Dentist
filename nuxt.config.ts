// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  modules: ['vuetify-nuxt-module'],
  runtimeConfig: {
    // Private keys (only available on server-side)
    smtpUser: process.env.NUXT_SMTP_USER,
    smtpPassword: process.env.NUXT_SMTP_PASSWORD,
    
    // Public keys (exposed to client-side if needed)
    public: {
      // Add any public config here if needed
    }
  },
  vuetify: {
    /* module options */
    vuetifyOptions: {
      theme: {
        defaultTheme: 'light',
        themes: {
          light: {
            colors: {
              primary: '#1976D2',
              secondary: '#424242',
              accent: '#82B1FF',
              error: '#FF5252',
              info: '#2196F3',
              success: '#4CAF50',
              warning: '#FB8C00'
            }
          }
        }
      }
    }
  },
     app: {
    head: {
      title: 'স্মাইল ডেন্টাল ক্লিনিক - আপনার হাসির যত্ন আমাদের দায়িত্ব',
      meta: [
        // বেসিক ডেসক্রিপশন
        { name: 'description', content: 'অভিজ্ঞ ডেন্টিস্টদের তত্ত্বাবধানে আধুনিক ও ব্যথামুক্ত ডেন্টাল সেবা। অ্যাপয়েন্টমেন্ট নিন আজই।' },

        // Open Graph / Facebook এর জন্য
        { property: 'og:type', content: 'website' },
        { property: 'og:title', content: 'স্মাইল ডেন্টাল ক্লিনিক - সেরা ডেন্টাল সেবা' },
        { property: 'og:description', content: 'অভিজ্ঞ ডেন্টিস্টদের তত্ত্বাবধানে আধুনিক ও ব্যথামুক্ত ডেন্টাল সেবা।' },
        { property: 'og:image', content: '/dental-og-image.webp' }, // public ফোল্ডারের ফাইল
        { property: 'og:image:width', content: '1200' },
        { property: 'og:image:height', content: '630' },

        // Twitter Card এর জন্য (Optional but Recommended)
        { name: 'twitter:card', content: 'summary_large_image' },
        { name: 'twitter:title', content: 'স্মাইল ডেন্টাল ক্লিনিক' },
        { name: 'twitter:image', content: '/dental-og-image.webp' }
      ]
    }
  }
})