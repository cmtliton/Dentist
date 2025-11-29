<template>
  <v-app>
    <!-- Mobile Navigation Drawer (Sidebar) -->
    <v-navigation-drawer
      v-model="drawer"
      temporary
      location="left"
      class="d-md-none"
    >
      <div class="pa-4 text-center">
        <h3 class="text-primary font-weight-bold">স্মাইল ডেন্টাল</h3>
        <p class="text-caption">আপনার হাসির যত্ন আমাদের দায়িত্ব</p>
      </div>
      <v-divider></v-divider>
      
      <v-list nav>
        <v-list-item
          v-for="(item, i) in menuItems"
          :key="i"
          @click="scrollToSection(item.target)"
          :prepend-icon="item.icon"
          :title="item.title"
          class="mb-2"
          rounded="lg"
        ></v-list-item>
        
        <!-- Mobile CTA Button -->
        <div class="pa-4">
          <v-btn
            block
            color="primary"
            variant="flat"
            size="large"
            @click="scrollToSection('#appointment')"
          >
            অ্যাপয়েন্টমেন্ট নিন
          </v-btn>
        </div>
      </v-list>
    </v-navigation-drawer>

    <!-- Header / App Bar -->
    <v-app-bar :elevation="2" color="white" height="80">
      <v-container class="d-flex align-center py-0 fill-height">
        
        <!-- Hamburger Menu Icon (Visible only on Mobile) -->
        <v-app-bar-nav-icon
          variant="text"
          @click.stop="drawer = !drawer"
          class="d-md-none mr-2"
        ></v-app-bar-nav-icon>

        <!-- Logo / Clinic Name -->
        <div class="d-flex align-center cursor-pointer" @click="scrollToSection('#hero')">
          <v-icon icon="mdi-tooth" color="primary" size="x-large" class="mr-2"></v-icon>
          <div>
            <h2 class="text-h6 text-md-h5 font-weight-bold text-primary mb-0" style="line-height: 1;">
              স্মাইল ডেন্টাল
            </h2>
            <small class="text-caption text-grey">ডেন্টাল কেয়ার</small>
          </div>
        </div>

        <v-spacer></v-spacer>

        <!-- Desktop Menu Items (Hidden on Mobile) -->
        <div class="d-none d-md-flex align-center">
          <v-btn
            v-for="(item, i) in menuItems"
            :key="i"
            variant="text"
            class="text-capitalize text-body-1 font-weight-medium mx-1"
            @click="scrollToSection(item.target)"
          >
            {{ item.title }}
          </v-btn>

          <!-- Desktop CTA Button -->
          <v-btn
            color="primary"
            variant="flat"
            class="ml-4 px-6 text-capitalize"
            rounded="pill"
            elevation="2"
            @click="scrollToSection('#appointment')"
          >
            অ্যাপয়েন্টমেন্ট নিন
          </v-btn>
        </div>
      </v-container>
    </v-app-bar>

    <!-- Main Content Area (Where other components will load) -->
    <v-main>
      <slot />
    </v-main>

    <!-- Simple Footer Section (Optional Placeholder) -->
    <AppFooter />
  </v-app>
</template>

<script setup>
import { ref } from 'vue'

// Drawer state for mobile menu
const drawer = ref(false)

// Menu items configuration
// 'target' হলো সেই সেকশনের ID যেখানে স্ক্রল করে যাবে
const menuItems = [
  { title: 'হোম', target: '#hero', icon: 'mdi-home-outline' },
  { title: 'আমাদের সম্পর্কে', target: '#about', icon: 'mdi-information-outline' },
  { title: 'সেবাসমূহ', target: '#services', icon: 'mdi-medical-bag' },
  { title: 'ডাক্তারগণ', target: '#doctors', icon: 'mdi-doctor' },
  { title: 'যোগাযোগ', target: '#contact', icon: 'mdi-phone-outline' },
]

// Smooth Scroll Function
const scrollToSection = (targetId) => {
  // Close drawer if open (mobile)
  drawer.value = false
  
  // Find element and scroll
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
/* Custom css if needed, but Vuetify handles most things */
.cursor-pointer {
  cursor: pointer;
}
</style>