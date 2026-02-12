<script setup>
import { ref } from 'vue';

const kaa = ref('default');
</script>

<template>
  <div class="p-10 flex flex-col items-center gap-[40px]">

    <div class="flex gap-[115px] ml-[25px]">
      <button @click="kaa = 'small'"><i class="bi bi-fullscreen-exit text-[20px]"></i></button>
      <button @click="kaa = 'right'"><i class="bi bi-arrow-right text-[25px]"></i></button>
      <button @click="kaa = 'hide'"><i class="bi bi-x-lg text-[25px]"></i></button>
    </div>
    <div>
      <img class="rounded-[5px] border-black transition-all duration-500 ml-[25px] object-cover" :class="{
        'w-[420px] h-80 opacity-100': kaa === 'default',
        'w-[420px] h-80 scale-50 translate-y-20': kaa === 'small',
        'w-20 h-[500px] translate-x-[220px]': kaa === 'right',
        'hidden': kaa === 'hide'
      }" src="C:\Users\Islombek\Desktop\oraliq imtihon\oraliq\public\Screenshot 2026-02-07 182156.png" alt="">
    </div>

  </div>

</template>