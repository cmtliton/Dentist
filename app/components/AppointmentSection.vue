<template>
  <!-- ID 'appointment' is crucial for menu scrolling -->
  <section id="appointment" class="bg-blue-grey-lighten-5 py-16">
    <v-container>
      <v-row align="center" justify="center">
        
        <!-- Left Side: Contact Info & Opening Hours -->
        <v-col cols="12" md="5" class="mb-8 mb-md-0">
          <v-chip color="primary" label class="mb-4 font-weight-bold">
            📞 যোগাযোগ করুন
          </v-chip>
          
          <h2 class="text-h4 font-weight-bold text-grey-darken-4 mb-4">
            আজই আপনার ভিজিট <br /> নিশ্চিত করুন
          </h2>
          
          <p class="text-body-1 text-grey-darken-1 mb-8">
            দাঁতের ব্যথা নিয়ে অবহেলা করবেন না। নিচের ফর্মটি পূরণ করুন অথবা সরাসরি আমাদের নাম্বারে কল করুন। আমরা দ্রুত আপনার সাথে যোগাযোগ করব।
          </p>

          <!-- Contact Details Cards -->
          <div class="d-flex align-start mb-6">
            <v-avatar color="white" rounded="lg" size="50" class="elevation-2 mr-4">
              <v-icon color="primary" icon="mdi-phone-in-talk"></v-icon>
            </v-avatar>
            <div>
              <h4 class="text-subtitle-1 font-weight-bold">হটলাইন নাম্বার</h4>
              <p class="text-body-2 text-grey-darken-2">+৮৮০ ১৭১১-১২৩৪৫৬</p>
              <p class="text-body-2 text-grey-darken-2">+৮৮০ ১৯৬৬-৭৮৯০১২</p>
            </div>
          </div>

          <div class="d-flex align-start mb-6">
            <v-avatar color="white" rounded="lg" size="50" class="elevation-2 mr-4">
              <v-icon color="primary" icon="mdi-map-marker"></v-icon>
            </v-avatar>
            <div>
              <h4 class="text-subtitle-1 font-weight-bold">আমাদের ঠিকানা</h4>
              <p class="text-body-2 text-grey-darken-2">
                হাউজ #১২, রোড #৫, ধানমন্ডি,<br /> ঢাকা-১২০৯, বাংলাদেশ।
              </p>
            </div>
          </div>

          <div class="d-flex align-start">
            <v-avatar color="white" rounded="lg" size="50" class="elevation-2 mr-4">
              <v-icon color="primary" icon="mdi-clock-outline"></v-icon>
            </v-avatar>
            <div>
              <h4 class="text-subtitle-1 font-weight-bold">রুগী দেখার সময়</h4>
              <p class="text-body-2 text-grey-darken-2">শনি - বৃহস্পতি: সকাল ১০টা - রাত ৯টা</p>
              <p class="text-body-2 text-error font-weight-bold">শুক্রবার: বিকাল ৪টা - রাত ৯টা</p>
            </div>
          </div>
        </v-col>

        <!-- Right Side: The Appointment Form -->
        <v-col cols="12" md="7" lg="6">
          <v-card class="rounded-xl pa-6 pa-md-8 elevation-6" border>
            <h3 class="text-h5 font-weight-bold text-primary mb-6 text-center">
              অ্যাপয়েন্টমেন্ট ফর্ম
            </h3>

            <v-form v-model="formValid" @submit.prevent="submitAppointment">
              <v-row>
                <!-- Name Field -->
                <v-col cols="12" md="6">
                  <v-text-field
                    v-model="formData.name"
                    label="আপনার নাম"
                    placeholder="পুরো নাম লিখুন"
                    variant="outlined"
                    color="primary"
                    prepend-inner-icon="mdi-account"
                    :rules="[rules.required]"
                    density="comfortable"
                  ></v-text-field>
                </v-col>

                <!-- Phone Field -->
                <v-col cols="12" md="6">
                  <v-text-field
                    v-model="formData.phone"
                    label="মোবাইল নাম্বার"
                    placeholder="017..."
                    variant="outlined"
                    color="primary"
                    prepend-inner-icon="mdi-phone"
                    type="tel"
                    :rules="[rules.required, rules.phone]"
                    density="comfortable"
                  ></v-text-field>
                </v-col>

                <!-- Service Selection -->
                <v-col cols="12" md="6">
                  <v-select
                    v-model="formData.service"
                    :items="serviceList"
                    label="কোনটি প্রয়োজন?"
                    variant="outlined"
                    color="primary"
                    prepend-inner-icon="mdi-tooth"
                    :rules="[rules.required]"
                    density="comfortable"
                  ></v-select>
                </v-col>

                <!-- Date Selection -->
                <v-col cols="12" md="6">
                  <v-text-field
                    v-model="formData.date"
                    type="date"
                    label="সম্ভাব্য তারিখ"
                    variant="outlined"
                    color="primary"
                    :rules="[rules.required]"
                    density="comfortable"
                  ></v-text-field>
                </v-col>

                <!-- Message Field -->
                <v-col cols="12">
                  <v-textarea
                    v-model="formData.message"
                    label="আপনার সমস্যা সংক্ষেপে লিখুন (ঐচ্ছিক)"
                    variant="outlined"
                    color="primary"
                    rows="3"
                    density="comfortable"
                  ></v-textarea>
                </v-col>

                <!-- Submit Button -->
                <v-col cols="12">
                  <v-btn
                    type="submit"
                    block
                    color="primary"
                    size="x-large"
                    rounded="lg"
                    :loading="loading"
                    :disabled="!formValid"
                    class="font-weight-bold text-capitalize"
                  >
                    বুকিং নিশ্চিত করুন
                  </v-btn>
                </v-col>
              </v-row>
            </v-form>
          </v-card>
        </v-col>
      </v-row>
    </v-container>

    <!-- Success Snackbar Notification -->
    <v-snackbar
      v-model="snackbar"
      color="success"
      location="top"
      timeout="4000"
    >
      <div class="d-flex align-center">
        <v-icon icon="mdi-check-circle" class="mr-2"></v-icon>
        <div>
          <span class="font-weight-bold">ধন্যবাদ!</span> আপনার তথ্য জমা হয়েছে।
          <br><small>আমরা শীঘ্রই আপনাকে কল করে অ্যাপয়েন্টমেন্ট কনফার্ম করবো।</small>
        </div>
      </div>
    </v-snackbar>

    <!-- Error Snackbar Notification -->
    <v-snackbar
      v-model="errorSnackbar"
      color="error"
      location="top"
      timeout="5000"
    >
      <div class="d-flex align-center">
        <v-icon icon="mdi-alert-circle" class="mr-2"></v-icon>
        <div>
          <span class="font-weight-bold">দুঃখিত!</span> {{ errorMessage }}
          <br><small>দয়া করে আবার চেষ্টা করুন।</small>
        </div>
      </div>
    </v-snackbar>
  </section>
</template>

<script setup>
import { ref, reactive } from 'vue'

// UI States
const formValid = ref(false)
const loading = ref(false)
const snackbar = ref(false)
const errorSnackbar = ref(false)
const errorMessage = ref('')

// Form Data Model
const formData = reactive({
  name: '',
  phone: '',
  service: null,
  date: '',
  message: ''
})

// Service Options for Dropdown
const serviceList = [
  'দাঁতের চেকআপ (General Checkup)',
  'দাঁত ব্যথা / রুট ক্যানেল',
  'দাঁত তোলা (Extraction)',
  'স্কেলিং ও পলিশিং',
  'ব্রেস / অর্থোডন্টিক্স',
  'অন্যান্য'
]

// Validation Rules
const rules = {
  required: value => !!value || 'এই ঘরটি পূরণ করা আবশ্যক',
  phone: value => {
    const pattern = /(^(\+8801|8801|01|008801))[1|3-9]{1}(\d{8})$/
    return pattern.test(value) || 'সঠিক বাংলাদেশী মোবাইল নাম্বার দিন'
  }
}

// Form Submission Handler
const submitAppointment = async () => {
  if (!formValid.value) return

  loading.value = true

  try {
    // Send appointment data to the API
    const response = await $fetch('/api/send-appointment-email', {
      method: 'POST',
      body: {
        name: formData.name,
        phone: formData.phone,
        service: formData.service,
        date: formData.date,
        message: formData.message
      }
    })

    // Check if the API call was successful
    if (response && response.success) {
      // Show success snackbar
      snackbar.value = true
      
      // Reset Form
      formData.name = ''
      formData.phone = ''
      formData.service = null
      formData.date = ''
      formData.message = ''
      
      // Reset form validation
      formValid.value = false
    } else {
      // Handle API error response
      throw new Error(response?.error || 'Failed to submit appointment. Please try again.')
    }
  } catch (error) {
    // Handle network errors or API errors
    console.error('Error submitting appointment:', error)
    
    // Show error snackbar
    errorMessage.value = error.data?.error || error.message || 'Failed to submit appointment. Please try again later.'
    errorSnackbar.value = true
  } finally {
    loading.value = false
  }
}
</script>