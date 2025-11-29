<template>
  <!-- ID 'contact' is crucial for menu scrolling -->
  <section id="contact" class="py-16 bg-white">
    <v-container>
      
      <!-- Section Header -->
      <div class="text-center mb-10">
        <p class="text-primary font-weight-bold text-uppercase mb-2">
          লোকেশন
        </p>
        <h2 class="text-h4 font-weight-bold text-grey-darken-4">
          আমাদের ক্লিনিকে আসার সহজ উপায়
        </h2>
      </div>

      <v-card class="rounded-xl overflow-hidden elevation-10" border>
        <v-row no-gutters>
          
          <!-- Left Side: Contact Info & Details -->
          <v-col cols="12" md="4" class="bg-primary text-white pa-8 pa-md-10 d-flex flex-column justify-center">
            
            <h3 class="text-h5 font-weight-bold mb-6">যোগাযোগের তথ্য</h3>

            <!-- Address -->
            <div class="d-flex mb-6">
              <v-avatar color="white" variant="tonal" size="40" class="mr-4">
                <v-icon icon="mdi-map-marker" color="white"></v-icon>
              </v-avatar>
              <div>
                <h4 class="text-subtitle-1 font-weight-bold mb-1">ঠিকানা</h4>
                <p class="text-body-2 text-blue-lighten-4">
                  হাউজ #১২, রোড #৫, ধানমন্ডি,<br> ঢাকা-১২০৯, বাংলাদেশ।
                </p>
                <p class="text-caption mt-2 text-blue-lighten-4">
                  (ধানমন্ডি লেকের ঠিক বিপরীত পাশে)
                </p>
              </div>
            </div>

            <!-- Phone -->
            <div class="d-flex mb-6">
              <v-avatar color="white" variant="tonal" size="40" class="mr-4">
                <v-icon icon="mdi-phone" color="white"></v-icon>
              </v-avatar>
              <div>
                <h4 class="text-subtitle-1 font-weight-bold mb-1">ফোন নাম্বার</h4>
                <p class="text-body-2 text-blue-lighten-4">+৮৮০ ১৭১১-১২৩৪৫৬</p>
                <p class="text-body-2 text-blue-lighten-4">+৮৮০ ১৯৬৬-৭৮৯০১২</p>
              </div>
            </div>

            <!-- Email -->
            <div class="d-flex mb-8">
              <v-avatar color="white" variant="tonal" size="40" class="mr-4">
                <v-icon icon="mdi-email" color="white"></v-icon>
              </v-avatar>
              <div>
                <h4 class="text-subtitle-1 font-weight-bold mb-1">ইমেইল</h4>
                <p class="text-body-2 text-blue-lighten-4">contact@smiledental.com</p>
              </div>
            </div>

            <!-- Social Media Links -->
            <div>
              <h4 class="text-subtitle-1 font-weight-bold mb-3">ফলো করুন</h4>
              <div class="d-flex gap-2">
                <v-btn icon="mdi-facebook" variant="outlined" color="white" size="small" class="mr-2"></v-btn>
                <v-btn icon="mdi-instagram" variant="outlined" color="white" size="small" class="mr-2"></v-btn>
                <v-btn icon="mdi-youtube" variant="outlined" color="white" size="small"></v-btn>
              </div>
            </div>

          </v-col>

          <!-- Right Side: Google Map -->
          <v-col cols="12" md="8" class="position-relative" style="min-height: 450px;">
            <!-- 
              Google Map Iframe 
              NOTE: এখানে ধানমন্ডির একটি ডেমো লোকেশন দেওয়া হয়েছে।
              আপনি Google Maps এ আপনার ক্লিনিকের লোকেশন সার্চ করে Share > Embed a map থেকে লিংকটি নিয়ে src তে বসাবেন।
            -->
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3651.840742784566!2d90.3759963149814!3d23.753043984588048!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3755b8ad7d800001%3A0x8c79294636601625!2sDhanmondi%20Lake!5e0!3m2!1sen!2sbd!4v1626000000000!5m2!1sen!2sbd" 
              width="100%" 
              height="100%" 
              style="border:0; position: absolute; top: 0; left: 0;" 
              allowfullscreen="" 
              loading="lazy" 
              referrerpolicy="no-referrer-when-downgrade"
            ></iframe>
          </v-col>

        </v-row>
      </v-card>
    </v-container>
  </section>
</template>

<script setup>
// No specific script logic needed for this static component
</script>

<style scoped>
/* Ensure the map takes full height on mobile too */
iframe {
  width: 100%;
  height: 100%;
}
</style>