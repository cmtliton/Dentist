<template>
  <div class="bg-white">
    
    <!-- Part 1: About Us Section -->
    <!-- ID 'about' is here for menu scrolling -->
    <section id="about" class="py-16">
      <v-container>
        <v-row align="center">
          <!-- Left: Image Collage / Visual -->
          <v-col cols="12" md="6">
            <div class="position-relative pr-md-4">
              <!-- Main Clinic Image -->
              <v-img
               lazy-src="https://picsum.photos/id/11/100/60"
                src="https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?q=80&w=800&auto=format&fit=crop"
                class="rounded-xl shadow-lg"
                height="400"
                cover
                alt="Modern Clinic Interior"
              ></v-img>
              
              <!-- Floating Stats Card -->
              <v-card
                class="position-absolute bottom-0 right-0 mb-n6 mr-n6 rounded-xl pa-4 bg-primary text-white elevation-10 d-none d-md-block"
                max-width="200"
              >
                <div class="text-h4 font-weight-bold">১২+</div>
                <div class="text-caption">বছর ধরে সেবায় নিয়োজিত</div>
              </v-card>
            </div>
          </v-col>

          <!-- Right: Content -->
          <v-col cols="12" md="6" class="pl-md-10 mt-8 mt-md-0">
            <p class="text-primary font-weight-bold text-uppercase mb-2">
              আমাদের সম্পর্কে
            </p>
            <h2 class="text-h4 font-weight-bold text-grey-darken-4 mb-4">
              আমরা দিচ্ছি আন্তর্জাতিক মানের <br> ডেন্টাল সেবা
            </h2>
            <p class="text-body-1 text-grey-darken-1 mb-6 text-justify">
              "স্মাইল ডেন্টাল" এ আমরা বিশ্বাস করি প্রতিটি হাসি মূল্যবান। আমাদের ক্লিনিকে রয়েছে অত্যাধুনিক স্টেরিলাইজেশন (জীবাণুমুক্তকরণ) পদ্ধতি। আমাদের অভিজ্ঞ ডাক্তাররা রোগীদের সর্বোচ্চ যত্ন সহকারে চিকিৎসা প্রদান করেন। আমরা শুধুমাত্র দাঁতের চিকিৎসাই করি না, আমরা আপনার হাসির সৌন্দর্য ফিরিয়ে আনি।
            </p>

            <!-- Feature List -->
            <v-list density="compact" class="bg-transparent">
              <v-list-item class="px-0">
                <template v-slot:prepend>
                  <v-icon color="success" icon="mdi-check-circle"></v-icon>
                </template>
                <v-list-item-title class="font-weight-medium">শতভাগ জীবাণুমুক্ত পরিবেশ (Autoclave Sterilization)</v-list-item-title>
              </v-list-item>
              
              <v-list-item class="px-0">
                <template v-slot:prepend>
                  <v-icon color="success" icon="mdi-check-circle"></v-icon>
                </template>
                <v-list-item-title class="font-weight-medium">ডিজিটাল এক্স-রে সুবিধা</v-list-item-title>
              </v-list-item>

              <v-list-item class="px-0">
                <template v-slot:prepend>
                  <v-icon color="success" icon="mdi-check-circle"></v-icon>
                </template>
                <v-list-item-title class="font-weight-medium">শিশুদের জন্য বিশেষ যত্ন</v-list-item-title>
              </v-list-item>
            </v-list>
          </v-col>
        </v-row>
      </v-container>
    </section>

    <v-divider></v-divider>

    <!-- Part 2: Doctors Team Section -->
    <!-- ID 'doctors' is here for menu scrolling -->
    <section id="doctors" class="py-16 bg-grey-lighten-5">
      <v-container>
        <div class="text-center mb-12">
          <p class="text-primary font-weight-bold text-uppercase mb-2">
            আমাদের বিশেষজ্ঞ টিম
          </p>
          <h2 class="text-h4 font-weight-bold text-grey-darken-4">
            অভিজ্ঞ ডেন্টিস্টদের সাথে পরিচিত হোন
          </h2>
        </div>

        <v-row>
          <v-col
            v-for="(doc, i) in doctors"
            :key="i"
            cols="12"
            sm="6"
            md="4"
          >
            <v-card class="mx-auto rounded-xl elevation-3 h-100 overflow-hidden doctor-card">
              <!-- Doctor Image -->
              <div class="overflow-hidden">
                <v-img
                  :src="doc.image"
                  height="300"
                  cover
                  class="transition-transform doctor-img"
                  position="top center"
                ></v-img>
              </div>

              <v-card-item class="text-center pt-6">
                <h3 class="text-h6 font-weight-bold text-primary mb-1">
                  {{ doc.name }}
                </h3>
                <div class="text-caption text-uppercase font-weight-bold text-grey mb-2">
                  {{ doc.specialty }}
                </div>
                <v-chip size="small" variant="tonal" color="secondary" class="mb-4">
                  {{ doc.degree }}
                </v-chip>
                
                <p class="text-body-2 text-grey-darken-1 mb-0 px-2">
                  {{ doc.bio }}
                </p>
              </v-card-item>

              <v-card-actions class="justify-center pb-6">
                <v-btn
                  variant="outlined"
                  color="primary"
                  rounded="pill"
                  size="small"
                  class="text-capitalize"
                  @click="scrollToAppointment"
                >
                  অ্যাপয়েন্টমেন্ট নিন
                </v-btn>
              </v-card-actions>
            </v-card>
          </v-col>
        </v-row>
      </v-container>
    </section>
  </div>
</template>

<script setup>
import { ref } from 'vue'

// Doctor Data (Placeholder data with realistic Bengali context)
const doctors = ref([
  {
    name: 'ডাঃ রফিকুল ইসলাম',
    degree: 'BDS (Dhaka), FCPS (Surgery)',
    specialty: 'চিফ কনসালটেন্ট ও সার্জন',
    bio: '১৫ বছরের অভিজ্ঞ এই ডাক্তার জটিল দাঁত তোলা এবং ইমপ্লান্ট সার্জারিতে বিশেষভাবে দক্ষ।',
    image: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?q=80&w=800&auto=format&fit=crop'
  },
  {
    name: 'ডাঃ নুসরাত জাহান',
    degree: 'BDS, MPH, PGT (Orthodontics)',
    specialty: 'অর্থোডন্টিস্ট (ব্রেস স্পেশালিস্ট)',
    bio: 'আঁকাবাঁকা দাঁত সোজা করা এবং স্মাইল ডিজাইনিংয়ে তিনি অত্যন্ত দক্ষ ও যত্নশীল।',
    image: 'https://images.unsplash.com/photo-1594824476967-48c8b964273f?q=80&w=800&auto=format&fit=crop'
  },
  {
    name: 'ডাঃ তানভীর আহমেদ',
    degree: 'BDS, DDV (Cosmetic Dentistry)',
    specialty: 'কসমেটিক ডেন্টিস্ট',
    bio: 'দাঁতের রুট ক্যানেল এবং লেজার হোয়াইটেনিং চিকিৎসায় তার বিশেষ সুনাম রয়েছে।',
    image: 'https://images.unsplash.com/photo-1537368910025-700350fe46c7?q=80&w=800&auto=format&fit=crop'
  }
])

// Function to scroll to appointment form
const scrollToAppointment = () => {
  const element = document.querySelector('#appointment')
  if (element) {
    element.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }
}
</script>

<style scoped>
/* Zoom effect on image hover */
.doctor-card:hover .doctor-img {
  transform: scale(1.1);
}

.transition-transform {
  transition: transform 0.4s ease-in-out;
}
</style>