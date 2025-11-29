<template>
  <div>
    <!-- ১. হিরো / ব্যানার সেকশন -->
    <HeroSection />
    
    <!-- ২. সার্ভিস সেকশন -->
    <ServicesSection />

    <!-- ৩. আমাদের সম্পর্কে ও ডাক্তার পরিচিতি -->
    <!-- এই কম্পোনেন্টের ভেতরেই id="about" এবং id="doctors" আছে -->
    <DoctorsSection />

    <!-- ৪. অ্যাপয়েন্টমেন্ট / বুকিং সেকশন -->
    <AppointmentSection />

    <ContactMapSection />

  </div>
</template>

<script setup>
useSeoMeta({
  title: 'স্মাইল ডেন্টাল ক্লিনিক',
  description: 'অভিজ্ঞ ডেন্টিস্টদের তত্ত্বাবধানে আধুনিক ও ব্যথামুক্ত ডেন্টাল সেবা।',
  ogTitle: 'স্মাইল ডেন্টাল ক্লিনিক - সেরা ডেন্টাল সেবা',
  ogDescription: 'অভিজ্ঞ ডেন্টিস্টদের তত্ত্বাবধানে আধুনিক ও ব্যথামুক্ত ডেন্টাল সেবা।',
  ogImage: '/dental-og-image.jpg', // Public folder path
  twitterCard: 'summary_large_image',
})
</script>