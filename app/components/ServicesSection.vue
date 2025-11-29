<template>
  <!-- ID 'services' is required for the menu scroll logic -->
  <section id="services" class="bg-grey-lighten-5 py-16">
    <v-container>
      
      <!-- Section Header -->
      <v-row justify="center" class="mb-10">
        <v-col cols="12" md="8" class="text-center">
          <p class="text-primary font-weight-bold text-uppercase mb-2 letter-spacing-2">
            আমাদের চিকিৎসা সেবাসমূহ
          </p>
          <h2 class="text-h4 text-md-h3 font-weight-bold text-grey-darken-4 mb-4">
            আপনার দাঁতের সুরক্ষায় <br class="d-md-none" /> আমরা নিয়োজিত
          </h2>
          <p class="text-body-1 text-grey-darken-1">
            আমরা সর্বাধুনিক প্রযুক্তি ব্যবহার করে দাঁতের সব ধরণের জটিল সমস্যার সমাধান দিই। আমাদের সেবাসমূহ নিচে দেওয়া হলো।
          </p>
        </v-col>
      </v-row>

      <!-- Services Grid -->
      <v-row>
        <v-col
          v-for="(service, index) in services"
          :key="index"
          cols="12"
          sm="6"
          lg="4"
        >
          <!-- Hover Effect Card -->
          <v-hover v-slot="{ isHovering, props }">
            <v-card
              v-bind="props"
              :elevation="isHovering ? 12 : 2"
              class="mx-auto h-100 transition-swing rounded-xl pa-6 text-center position-relative overflow-hidden"
              border
            >
              <!-- Decorative Circle Background for Icon -->
              <div class="icon-bg bg-blue-lighten-5 rounded-circle mx-auto mb-6 d-flex align-center justify-center">
                <v-icon
                  :icon="service.icon"
                  color="primary"
                  size="40"
                ></v-icon>
              </div>

              <h3 class="text-h6 font-weight-bold mb-3 text-grey-darken-4">
                {{ service.title }}
              </h3>
              
              <p class="text-body-2 text-grey-darken-1 mb-6" style="line-height: 1.6;">
                {{ service.description }}
              </p>

              <!-- Learn More Button -->
              <v-btn
                variant="text"
                color="primary"
                class="font-weight-bold px-0"
                append-icon="mdi-arrow-right"
              >
                বিস্তারিত দেখুন
              </v-btn>
              
              <!-- Bottom Border Animation on Hover -->
              <div 
                class="bottom-bar bg-primary position-absolute bottom-0 left-0 w-100" 
                :style="{ height: '4px', transform: isHovering ? 'scaleX(1)' : 'scaleX(0)', transition: 'transform 0.3s ease' }"
              ></div>
            </v-card>
          </v-hover>
        </v-col>
      </v-row>

      <!-- Bottom CTA Text -->
      <div class="text-center mt-12">
        <p class="text-body-1">
          আপনার সমস্যাটি খুঁজে পাচ্ছেন না? 
          <a href="#contact" class="text-primary font-weight-bold text-decoration-none">
            আমাদের সাথে যোগাযোগ করুন
          </a>
        </p>
      </div>

    </v-container>
  </section>
</template>

<script setup>
import { ref } from 'vue'

// Service Data (Bengali)
const services = ref([
  {
    title: 'রুট ক্যানেল ট্রিটমেন্ট',
    description: 'দাঁত না তুলে ব্যথামুক্ত উপায়ে রুট ক্যানেল চিকিৎসার মাধ্যমে দাঁত সংরক্ষণ করুন। আমরা আধুনিক রোটারি মেশিন ব্যবহার করি।',
    icon: 'mdi-tooth-outline'
  },
  {
    title: 'দাঁত তোলা (Extraction)',
    description: 'খুবই জটিল ও আক্কেল দাঁত (Wisdom Tooth) সার্জারির মাধ্যমে ব্যথামুক্ত উপায়ে তোলা হয়।',
    icon: 'mdi-tooth-remove' // or mdi-pliers
  },
  {
    title: 'স্কেলিং ও পলিশিং',
    description: 'দাঁতের মাড়ি থেকে রক্ত পড়া বন্ধ করা এবং দাঁতের পাথর পরিষ্কার করে দুর্গন্ধ দূর করতে স্কেলিং জরুরি।',
    icon: 'mdi-water-outline'
  },
  {
    title: 'ডেন্টাল ইমপ্লান্ট',
    description: 'হারানো দাঁতের জায়গায় স্থায়ীভাবে নতুন দাঁত প্রতিস্থাপন। এটি দেখতে ও কাজ করতে একদম আসল দাঁতের মতো।',
    icon: 'mdi-screw-machine-flat-top'
  },
  {
    title: 'অর্থোডন্টিক্স (ব্রেস)',
    description: 'আঁকাবাঁকা ও উঁচু দাঁত সোজা করার জন্য আমরা মেটাল ব্রেস এবং ক্লিয়ার এলাইনার চিকিৎসা প্রদান করি।',
    icon: 'mdi-face-shimmer-outline'
  },
  {
    title: 'টিথ হোয়াইটেনিং',
    description: 'লেজার প্রযুক্তির মাধ্যমে দাঁতের হলুদ ভাব দূর করে দাঁতকে করে তুলুন ধবধবে সাদা ও উজ্জ্বল।',
    icon: 'mdi-creation' // Sparkle icon
  }
])
</script>

<style scoped>
/* Custom Styling */
.letter-spacing-2 {
  letter-spacing: 2px;
}

.icon-bg {
  width: 80px;
  height: 80px;
  transition: all 0.3s ease;
}

/* On hover, make the icon background slightly darker blue */
.v-card:hover .icon-bg {
  background-color: #BBDEFB !important; /* Blue lighten-4 */
  transform: scale(1.1);
}

.transition-swing {
  transition: all 0.3s cubic-bezier(0.25, 0.8, 0.5, 1);
}
</style>