<script setup>
import { ref } from 'vue';
import TheWelcome from '../components/TheWelcome.vue'

</script>
<template>
  <div>
    <img class="absolute z-[-1] w-[100%] h-[110%] "
      src="https://yastatic.net/s3/passport-auth-customs/customs/_/68a28034.webp" alt="">
  </div>
  <div class="min-h-screen flex items-center justify-center bg-[url('/bg.jpg')] bg-cover bg-center">

    <div class="absolute h-[120vh] w-[100%] bg-black/40"></div>


    <div class="relative w-[360px] rounded-3xl bg-[#1c1f26]/90 backdrop-blur-xl p-6 text-white shadow-2xl">

      <h1 class="text-2xl font-semibold text-center">Yandex ID</h1>
      <p class="text-center text-gray-300 mt-2">ID bilan kiring</p>

      <div class="mt-6 flex bg-black/40 rounded-full p-1">
        <button class="flex-1 py-2 rounded-full text-gray-400">
          Pochta
        </button>
        <button class="flex-1 py-2 rounded-full bg-[#2a2d36] text-white">
          Telefon raqami
        </button>
      </div>

      <div class="mt-5 flex items-center gap-2 bg-black/40 rounded-xl px-4 py-3">
        <span class="text-gray-400"></span>
        <input type="tel" placeholder="+000 000 000 000"
          class="bg-transparent outline-none flex-1 text-gray-300 placeholder-gray-500" />

        <button class="text-gray-400 hover:text-white">X</button>
      </div>

      <div class="flex justify-center gap-4 mt-5">
        <div class="w-10 h-10 rounded-full bg-black/40 flex items-center justify-center">VK</div>
        <div class="w-10 h-10 rounded-full bg-black/40 flex items-center justify-center">G</div>
        <div class="w-10 h-10 rounded-full bg-black/40 flex items-center justify-center">@</div>
        <div class="w-10 h-10 rounded-full bg-black/40 flex items-center justify-center">OK</div>
        <div class="w-10 h-10 rounded-full bg-black/40 flex items-center justify-center">X</div>
      </div>

      <button class="mt-6 w-full py-3 rounded-full bg-white text-black font-semibold">
        Keyingisi
      </button>

      <div class="mt-4 space-y-3">
        <button class="w-full py-3 rounded-full bg-black/40 text-white">
          Yuz yoki barmoq izi orqali
        </button>

        <button class="w-full py-3 rounded-full bg-black/40 text-white">
          QR-kod
        </button>

        <button class="w-full py-3 rounded-full bg-black/40 text-white">
          ID yaratish
        </button>
      </div>
    </div>
  </div>

</template>