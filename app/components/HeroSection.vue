<template>
  <!-- ID 'hero' is crucial for the menu scroll logic -->
  <section id="hero" class="bg-blue-lighten-5 position-relative overflow-hidden">
    <v-container class="py-12 py-md-16">
      <v-row align="center" justify="center">
        
        <!-- Left Side: Text Content -->
        <v-col cols="12" md="6" class="text-center text-md-left order-2 order-md-1">
          
          <!-- Small Badge -->
          <v-chip
            color="primary"
            variant="tonal"
            class="mb-4 font-weight-bold"
            label
          >
            🦷 আধুনিক ও ব্যথামুক্ত চিকিৎসা
          </v-chip>

          <!-- Main Headline -->
          <h1 class="text-h3 text-md-h2 font-weight-bold text-primary mb-4" style="line-height: 1.2;">
            আপনার সুন্দর হাসি,<br />
            আমাদের পরম দায়িত্ব
          </h1>

          <!-- Subtitle / Description -->
          <p class="text-body-1 text-grey-darken-2 mb-6" style="max-width: 550px; margin: 0 auto 0 0;">
            অভিজ্ঞ ডেন্টিস্টদের তত্ত্বাবধানে এবং অত্যাধুনিক প্রযুক্তির সাহায্যে আমরা দিচ্ছি সম্পূর্ণ জীবাণুমুক্ত ডেন্টাল সেবার নিশ্চয়তা। আজই আপনার চেকআপ নিশ্চিত করুন।
          </p>

          <!-- Call to Action Buttons -->
          <div class="d-flex flex-column flex-sm-row justify-center justify-md-start gap-3">
            <v-btn
              color="primary"
              size="x-large"
              rounded="pill"
              elevation="4"
              class="px-8 mb-3 mb-sm-0 mr-sm-4 text-capitalize font-weight-bold"
              @click="scrollToAppointment"
            >
              অ্যাপয়েন্টমেন্ট নিন
            </v-btn>
            
            <v-btn
              color="secondary"
              variant="outlined"
              size="x-large"
              rounded="pill"
              class="px-8 text-capitalize font-weight-bold"
            >
              আমাদের সেবাসমূহ
            </v-btn>
          </div>

          <!-- Trust Indicators / Features -->
          <div class="mt-10 d-flex flex-wrap justify-center justify-md-start gap-4">
            <div class="d-flex align-center mr-6">
              <v-icon icon="mdi-check-circle" color="success" class="mr-2"></v-icon>
              <span class="text-body-2 font-weight-bold text-grey-darken-3">অভিজ্ঞ স্পেশালিস্ট</span>
            </div>
            <div class="d-flex align-center mr-6">
              <v-icon icon="mdi-check-circle" color="success" class="mr-2"></v-icon>
              <span class="text-body-2 font-weight-bold text-grey-darken-3">২৪/৭ ইমার্জেন্সি</span>
            </div>
            <div class="d-flex align-center">
              <v-icon icon="mdi-check-circle" color="success" class="mr-2"></v-icon>
              <span class="text-body-2 font-weight-bold text-grey-darken-3">আধুনিক ল্যাব</span>
            </div>
          </div>
        </v-col>

        <!-- Right Side: Image -->
        <v-col cols="12" md="6" class="order-1 order-md-2 mb-6 mb-md-0">
          <div class="image-wrapper text-center">
            <!-- Using a dentist/patient image from Unsplash as placeholder -->
            <v-img
             lazy-src="https://picsum.photos/id/11/100/60"
              src="https://images.unsplash.com/photo-1629909613654-28e377c37b09?q=80&w=800&auto=format&fit=crop"
              alt="Happy Dental Patient"
              class="rounded-xl mx-auto shadow-lg"
              max-width="100%"
              aspect-ratio="1"
              cover
              style="border-radius: 30px 0 30px 0 !important; box-shadow: 0 10px 30px rgba(0,0,0,0.1);"
            ></v-img>
          </div>
        </v-col>

      </v-row>
    </v-container>
  </section>
</template>

<script setup>
// Function to scroll to appointment section (similar to layout logic)
const scrollToAppointment = () => {
  const element = document.querySelector('#appointment')
  if (element) {
    element.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }
}
</script>

<style scoped>
/* Custom styling for extra polish */
.bg-blue-lighten-5 {
  background-color: #E3F2FD !important;
}

/* Add a subtle animation to the image */
.image-wrapper {
  animation: float 6s ease-in-out infinite;
}

@keyframes float {
  0% { transform: translateY(0px); }
  50% { transform: translateY(-15px); }
  100% { transform: translateY(0px); }
}
</style>