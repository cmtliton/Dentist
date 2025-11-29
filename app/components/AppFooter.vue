<template>
  <v-footer class="bg-grey-darken-4 text-white pt-16 pb-8">
    <v-container>
      <v-row>
        
        <!-- Column 1: Brand & Social -->
        <v-col cols="12" md="4" class="mb-8 mb-md-0">
          <div class="d-flex align-center mb-4">
            <v-icon icon="mdi-tooth" color="primary" size="large" class="mr-2"></v-icon>
            <h2 class="text-h5 font-weight-bold text-white">স্মাইল ডেন্টাল</h2>
          </div>
          
          <p class="text-grey-lighten-1 mb-6 pr-md-4" style="line-height: 1.6;">
            আমরা দিচ্ছি আধুনিক প্রযুক্তিনির্ভর ও ব্যথামুক্ত ডেন্টাল চিকিৎসা। আপনার হাসির সুরক্ষাই আমাদের মূল লক্ষ্য। আমাদের সাথে থাকার জন্য ধন্যবাদ।
          </p>

          <!-- Social Icons -->
          <div class="d-flex gap-2">
            <v-btn icon variant="tonal" color="white" size="small" class="mr-2">
              <v-icon icon="mdi-facebook"></v-icon>
            </v-btn>
            <v-btn icon variant="tonal" color="white" size="small" class="mr-2">
              <v-icon icon="mdi-instagram"></v-icon>
            </v-btn>
            <v-btn icon variant="tonal" color="white" size="small" class="mr-2">
              <v-icon icon="mdi-youtube"></v-icon>
            </v-btn>
            <v-btn icon variant="tonal" color="white" size="small">
              <v-icon icon="mdi-linkedin"></v-icon>
            </v-btn>
          </div>
        </v-col>

        <!-- Column 2: Quick Links (Scroll Logic included) -->
        <v-col cols="12" sm="6" md="4" class="mb-8 mb-md-0">
          <h3 class="text-h6 font-weight-bold mb-4 text-white">দ্রুত লিংক</h3>
          
          <ul class="list-unstyled text-grey-lighten-1">
            <li class="mb-2">
              <a @click.prevent="scrollToSection('#hero')" class="footer-link cursor-pointer">
                <v-icon icon="mdi-chevron-right" size="small" color="primary"></v-icon> হোম
              </a>
            </li>
            <li class="mb-2">
              <a @click.prevent="scrollToSection('#about')" class="footer-link cursor-pointer">
                <v-icon icon="mdi-chevron-right" size="small" color="primary"></v-icon> আমাদের সম্পর্কে
              </a>
            </li>
            <li class="mb-2">
              <a @click.prevent="scrollToSection('#services')" class="footer-link cursor-pointer">
                <v-icon icon="mdi-chevron-right" size="small" color="primary"></v-icon> সেবাসমূহ
              </a>
            </li>
            <li class="mb-2">
              <a @click.prevent="scrollToSection('#doctors')" class="footer-link cursor-pointer">
                <v-icon icon="mdi-chevron-right" size="small" color="primary"></v-icon> ডাক্তারগণ
              </a>
            </li>
            <li>
              <a @click.prevent="scrollToSection('#appointment')" class="footer-link cursor-pointer">
                <v-icon icon="mdi-chevron-right" size="small" color="primary"></v-icon> অ্যাপয়েন্টমেন্ট নিন
              </a>
            </li>
          </ul>
        </v-col>

        <!-- Column 3: Contact Info -->
        <v-col cols="12" sm="6" md="4">
          <h3 class="text-h6 font-weight-bold mb-4 text-white">যোগাযোগ</h3>
          
          <div class="d-flex align-start mb-4">
            <v-icon icon="mdi-map-marker" color="primary" class="mr-3 mt-1"></v-icon>
            <span class="text-grey-lighten-1">
              হাউজ #১২, রোড #৫, ধানমন্ডি,<br> ঢাকা-১২০৯, বাংলাদেশ।
            </span>
          </div>

          <div class="d-flex align-center mb-4">
            <v-icon icon="mdi-phone" color="primary" class="mr-3"></v-icon>
            <span class="text-grey-lighten-1">+৮৮০ ১৭১১-১২৩৪৫৬</span>
          </div>

          <div class="d-flex align-center mb-4">
            <v-icon icon="mdi-email" color="primary" class="mr-3"></v-icon>
            <span class="text-grey-lighten-1">info@smiledental.com</span>
          </div>

          <div class="d-flex align-center">
            <v-icon icon="mdi-clock" color="primary" class="mr-3"></v-icon>
            <span class="text-grey-lighten-1">সকাল ১০টা - রাত ৯টা (প্রতিদিন)</span>
          </div>
        </v-col>
      </v-row>

      <v-divider class="my-8 border-opacity-25"></v-divider>

      <!-- Bottom Footer -->
      <v-row align="center">
        <v-col cols="12" md="6" class="text-center text-md-left">
          <p class="text-caption text-grey">
            &copy; {{ new Date().getFullYear() }} <span class="text-white font-weight-bold">স্মাইল ডেন্টাল ক্লিনিক</span>. সর্বস্বত্ব সংরক্ষিত।
          </p>
        </v-col>
        <v-col cols="12" md="6" class="text-center text-md-right">
          <p class="text-caption text-grey">
            Developed by <a class="text-primary" href="https://assisthem.netlify.app/" target="_blank" rel="noopener noreferrer">AssisThem</a>
          </p>
        </v-col>
      </v-row>
    </v-container>
  </v-footer>
</template>

<script setup>
// Scroll Logic (Same as header)
const scrollToSection = (targetId) => {
  const element = document.querySelector(targetId)
  if (element) {
    element.scrollIntoView({ 
      behavior: 'smooth',
      block: 'start'
    })
  }
}
</script>

<style scoped>
.list-unstyled {
  list-style: none;
  padding: 0;
  margin: 0;
}

.footer-link {
  text-decoration: none;
  color: #E0E0E0; /* grey-lighten-2 */
  transition: color 0.3s ease;
  display: inline-flex;
  align-items: center;
}

.footer-link:hover {
  color: #1867C0; /* Vuetify Primary Blue */
  padding-left: 5px; /* Slight movement effect */
}

.cursor-pointer {
  cursor: pointer;
}
</style>