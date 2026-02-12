<script setup>
import { Swiper, SwiperSlide } from 'swiper/vue'

import 'swiper/css'
import 'swiper/css/navigation'

import { Autoplay, Navigation } from 'swiper/modules'
import { ref, computed, onMounted } from 'vue';
import TheWelcome from '../components/TheWelcome.vue'

const yana = ref(false)

</script>
<template>

  <body class="bg-white  text-black ml-[-20px]">
    <nav class="flex items-center pl-[120px] bg-[#F0F2F5] w-[100%] h-[30px] text-black">
      <p class=""><i class="bi bi-geo-alt"></i> Toshkent <i class="bi bi-chevron-down"></i></p>
      <p class="ml-[20px]">Topshirish punktlari</p>
      <p class="ml-[400px] text-[#7F6AFC]">Sotuvchi bo‘lish</p>
      <p class="ml-[20px] text-[#7F6AFC]">Topshirish punktini ochish</p>
      <p class="ml-[20px]">Savol-javob</p>
      <p class="ml-[20px]">Buyurtmalarim</p>
      <p class="ml-[20px] flex"><img class="w-[20px] h-[20px]"
          src="C:\Users\Islombek\Desktop\oraliq imtihon\oraliq\public\image copy 11.png" alt=""> O'zbekiston</p>
    </nav>
    <div class="text-black flex items-center">
      <img class="w-[220px] h-[50px] ml-[110px] mt-[15px]"
        src="C:\Users\Islombek\Desktop\oraliq imtihon\oraliq\public\image copy 12.png" alt="">
      <div class="text-[#7F4DFF] bg-[#E5E5FF] p-[5px] rounded-[4px] mt-[15px]">
        <p class=""><i class="bi bi-collection"></i> katalog</p>
      </div>
      <input class="border-[2px] w-[600px] h-[40px] mt-[15px] ml-[15px] rounded-[5px] pl-[25px]" type="search"
        placeholder="Maxsulotlar va turkumlar izlash">
      <p class="bg-[#EDEFF2] w-[60px] pl-[20px] h-[40px] mt-[15px] rounded-r-[5px] ml-[-30px] pt-[8px] text-[17px]"><i
          class="bi bi-search"></i></p>
      <div class="flex items-center">
        <div class="flex hover:bg-gray-300 p-[7px] rounded-[5px] ml-[20px] mt-[15px] gap-[5px]">
          <p><i class="bi bi-person "></i></p>
          <p>Kirish</p>
        </div>
        <div class="flex  hover:bg-gray-300 p-[7px] rounded-[5px] ml-[20px] mt-[15px] gap-[5px] ">
          <p><i class="bi bi-heart "></i></p>
          <p>saralanganlar</p>
        </div>
        <div class="flex hover:bg-gray-300 p-[7px] rounded-[5px] ml-[20px] mt-[15px] gap-[5px]">
          <p><i class="bi bi-bag "></i></p>
          <p>Kirish</p>
        </div>

      </div>
    </div>
    <div class="ml-[120px] mt-[10px] text-black font-bold text-[14px] flex gap-[30px]">
      <p>🔥Hafta tovarlari</p>
      <p>🔥Bahorgi kolleksiya</p>
      <p>🔥Sizning go'zaligingiz</p>
      <p>🔥xobbi va ijod</p>
      <p>🔥smartfonlari</p>
      <p>🔥ramazonga tayyorgarlik</p>
      <p class="text-gray-400 ">turizm,baliq ovi va ovchilik</p>
      <p class="text-gray-400">yana <i class="bi bi-chevron-down"></i></p>
    </div>
    <Swiper :navigation="true" :modules="[Navigation]" class="mySwiper">
      <SwiperSlide><img class="w-[1270px] h-[400px] ml-[50px] rounded-[10px]"
          src="https://images.uzum.uz/d60ql6bq345o6s41hj00/main_page_banner.jpg" alt=""></SwiperSlide>
      <SwiperSlide><img class="w-[1270px] h-[400px] ml-[50px] rounded-[10px]"
          src="https://images.uzum.uz/d5ot2iuj76og35gjqek0/main_page_banner.jpg" alt=""></SwiperSlide>
      <SwiperSlide><img class="w-[1270px] h-[400px] ml-[50px] rounded-[10px]"
          src="https://images.uzum.uz/d621hvrq345o6s421pkg/main_page_banner.jpg" alt=""></SwiperSlide>
      <SwiperSlide><img class="w-[1270px] h-[400px] ml-[50px] rounded-[10px]"
          src="https://images.uzum.uz/d60r7sjq345o6s41hsd0/main_page_banner.jpg" alt=""></SwiperSlide>
      <SwiperSlide><img class="w-[1270px] h-[400px] ml-[50px] rounded-[10px]"
          src="https://images.uzum.uz/d5n2ao6j76og35gj4e3g/main_page_banner.jpg" alt=""></SwiperSlide>
      <SwiperSlide><img class="w-[1270px] h-[400px] ml-[50px] rounded-[10px]"
          src="https://images.uzum.uz/d5t0dpuj76og35gldegg/main_page_banner.jpg" alt=""></SwiperSlide>
      <SwiperSlide><img class="w-[1270px] h-[400px] ml-[50px] rounded-[10px]"
          src="https://images.uzum.uz/d5i7qcbtqdhu87jrh5fg/main_page_banner.jpg" alt=""></SwiperSlide>
      <SwiperSlide><img class="w-[1270px] h-[400px] ml-[50px] rounded-[10px]"
          src="https://images.uzum.uz/d2tdb9niub35i07jlgng/main_page_banner.jpg" alt=""></SwiperSlide>
      <SwiperSlide><img class="w-[1270px] h-[400px] ml-[50px] rounded-[10px]"
          src="https://images.uzum.uz/d5ot2iuj76og35gjqek0/main_page_banner.jpg" alt=""></SwiperSlide>
    </Swiper>

    <div class="flex items-center text-black gap-[20px] ml-[130px] mt-[20px]">
      <p class="bg-[#EFEFEF] w-[305px] h-[60px] pl-[30px] pt-[12px] rounded-[10px] hover:bg-gray-200"><span
          class="mr-[10px] text-[20px]">🐻 </span>Onalar va bolalar uchun</p>
      <p class="bg-[#EFEFEF] w-[305px] h-[60px] pl-[35px] pt-[12px] rounded-[10px] hover:bg-gray-200"><span
          class="mr-[10px] text-[20px]">✔️</span> Arzon narxlar kafolati</p>
      <p class="bg-[#EFEFEF] w-[305px] h-[60px] pl-[45px] pt-[12px] rounded-[10px] hover:bg-gray-200"><span
          class="mr-[10px] text-[20px]">🥼</span> Zamonaviy bozor</p>
      <p class="bg-[#EFEFEF] w-[305px] h-[60px] pl-[65px] pt-[12px] rounded-[10px] hover:bg-gray-200"><span
          class="mr-[10px] text-[20px]">%</span>Foydali fevrall</p>
    </div>
    <p class="text-black text-[22px] font-[700] ml-[130px] mt-[25px]">Mashxur <i class="bi bi-chevron-right"></i></p>
    <div class="ml-[130px] mt-[20px] flex items-center gap-[35px]">
      <div>
        <img class="w-[220px] h-[300px] rounded-[10px]"
          src="https://images.uzum.uz/crgloans09cvvbjrh6cg/t_product_540_high.jpg" alt="">
        <p class="text-[#7000FF]">20 890 <i class="bi bi-credit-card-2-front-fill"></i></p>
        <p class="mt-[6px] text-gray-500 text-[13px]">21 990</p>
        <p class="mt-[6px] bg-[#FFFF00] w-[98px] pl-[2px] rounded-[4px] text-[12px]">1 557 so'm/oyiga</p>
        <p class="mt-[6px] text-gray-700 text-[14px]">Bug'doy uni MAKFA , yuqori nav, 2 kg</p>
        <p class="mt-[6px] text-[13px] text-gray-700">⭐ 4.9(3078 sharhlar)</p>
        <p class="text-white font-bold bg-[#7000FF] w-[220px] pl-[85px] h-[30px] pt-[3px] rounded-[10px]"><i
            class="bi bi-bag-plus"></i>Ertaga</p>
      </div>
      <div>
        <img class="w-[220px] h-[300px] rounded-[10px]"
          src="https://images.uzum.uz/crgloans09cvvbjrh6cg/t_product_540_high.jpg" alt="">
        <p class="text-[#7000FF]">20 890 <i class="bi bi-credit-card-2-front-fill"></i></p>
        <p class="mt-[6px] text-gray-500 text-[13px]">21 990</p>
        <p class="mt-[6px] bg-[#FFFF00] w-[98px] pl-[2px] rounded-[4px] text-[12px]">1 557 so'm/oyiga</p>
        <p class="mt-[6px] text-gray-700 text-[14px]">Bug'doy uni MAKFA , yuqori nav, 2 kg</p>
        <p class="mt-[6px] text-[13px] text-gray-700">⭐ 4.9(3078 sharhlar)</p>
        <p class="text-white font-bold bg-[#7000FF] w-[220px] pl-[85px] h-[30px] pt-[3px] rounded-[10px]"><i
            class="bi bi-bag-plus"></i>Ertaga</p>
      </div>
      <div>
        <img class="w-[220px] h-[300px] rounded-[10px]"
          src="https://images.uzum.uz/crgloans09cvvbjrh6cg/t_product_540_high.jpg" alt="">
        <p class="text-[#7000FF]">20 890 <i class="bi bi-credit-card-2-front-fill"></i></p>
        <p class="mt-[6px] text-gray-500 text-[13px]">21 990</p>
        <p class="mt-[6px] bg-[#FFFF00] w-[98px] pl-[2px] rounded-[4px] text-[12px]">1 557 so'm/oyiga</p>
        <p class="mt-[6px] text-gray-700 text-[14px]">Bug'doy uni MAKFA , yuqori nav, 2 kg</p>
        <p class="mt-[6px] text-[13px] text-gray-700">⭐ 4.9(3078 sharhlar)</p>
        <p class="text-white font-bold bg-[#7000FF] w-[220px] pl-[85px] h-[30px] pt-[3px] rounded-[10px]"><i
            class="bi bi-bag-plus"></i>Ertaga</p>
      </div>
      <div>
        <img class="w-[220px] h-[300px] rounded-[10px]"
          src="https://images.uzum.uz/crgloans09cvvbjrh6cg/t_product_540_high.jpg" alt="">
        <p class="text-[#7000FF]">20 890 <i class="bi bi-credit-card-2-front-fill"></i></p>
        <p class="mt-[6px] text-gray-500 text-[13px]">21 990</p>
        <p class="mt-[6px] bg-[#FFFF00] w-[98px] pl-[2px] rounded-[4px] text-[12px]">1 557 so'm/oyiga</p>
        <p class="mt-[6px] text-gray-700 text-[14px]">Bug'doy uni MAKFA , yuqori nav, 2 kg</p>
        <p class="mt-[6px] text-[13px] text-gray-700">⭐ 4.9(3078 sharhlar)</p>
        <p class="text-white font-bold bg-[#7000FF] w-[220px] pl-[85px] h-[30px] pt-[3px] rounded-[10px]"><i
            class="bi bi-bag-plus"></i>Ertaga</p>
      </div>
      <div>
        <img class="w-[220px] h-[300px] rounded-[10px]"
          src="https://images.uzum.uz/crgloans09cvvbjrh6cg/t_product_540_high.jpg" alt="">
        <p class="text-[#7000FF]">20 890 <i class="bi bi-credit-card-2-front-fill"></i></p>
        <p class="mt-[6px] text-gray-500 text-[13px]">21 990</p>
        <p class="mt-[6px] bg-[#FFFF00] w-[98px] pl-[2px] rounded-[4px] text-[12px]">1 557 so'm/oyiga</p>
        <p class="mt-[6px] text-gray-700 text-[14px]">Bug'doy uni MAKFA , yuqori nav, 2 kg</p>
        <p class="mt-[6px] text-[13px] text-gray-700">⭐ 4.9(3078 sharhlar)</p>
        <p class="text-white font-bold bg-[#7000FF] w-[220px] pl-[85px] h-[30px] pt-[3px] rounded-[10px]"><i
            class="bi bi-bag-plus"></i>Ertaga</p>
      </div>
    </div>
    <div class="ml-[130px] mt-[20px] flex items-center gap-[35px]">
      <div>
        <img class="w-[220px] h-[300px] rounded-[10px]"
          src="https://images.uzum.uz/crgloans09cvvbjrh6cg/t_product_540_high.jpg" alt="">
        <p class="text-[#7000FF]">20 890 <i class="bi bi-credit-card-2-front-fill"></i></p>
        <p class="mt-[6px] text-gray-500 text-[13px]">21 990</p>
        <p class="mt-[6px] bg-[#FFFF00] w-[98px] pl-[2px] rounded-[4px] text-[12px]">1 557 so'm/oyiga</p>
        <p class="mt-[6px] text-gray-700 text-[14px]">Bug'doy uni MAKFA , yuqori nav, 2 kg</p>
        <p class="mt-[6px] text-[13px] text-gray-700">⭐ 4.9(3078 sharhlar)</p>
        <p class="text-white font-bold bg-[#7000FF] w-[220px] pl-[85px] h-[30px] pt-[3px] rounded-[10px]"><i
            class="bi bi-bag-plus"></i>Ertaga</p>
      </div>
      <div>
        <img class="w-[220px] h-[300px] rounded-[10px]"
          src="https://images.uzum.uz/crgloans09cvvbjrh6cg/t_product_540_high.jpg" alt="">
        <p class="text-[#7000FF]">20 890 <i class="bi bi-credit-card-2-front-fill"></i></p>
        <p class="mt-[6px] text-gray-500 text-[13px]">21 990</p>
        <p class="mt-[6px] bg-[#FFFF00] w-[98px] pl-[2px] rounded-[4px] text-[12px]">1 557 so'm/oyiga</p>
        <p class="mt-[6px] text-gray-700 text-[14px]">Bug'doy uni MAKFA , yuqori nav, 2 kg</p>
        <p class="mt-[6px] text-[13px] text-gray-700">⭐ 4.9(3078 sharhlar)</p>
        <p class="text-white font-bold bg-[#7000FF] w-[220px] pl-[85px] h-[30px] pt-[3px] rounded-[10px]"><i
            class="bi bi-bag-plus"></i>Ertaga</p>
      </div>
      <div>
        <img class="w-[220px] h-[300px] rounded-[10px]"
          src="https://images.uzum.uz/crgloans09cvvbjrh6cg/t_product_540_high.jpg" alt="">
        <p class="text-[#7000FF]">20 890 <i class="bi bi-credit-card-2-front-fill"></i></p>
        <p class="mt-[6px] text-gray-500 text-[13px]">21 990</p>
        <p class="mt-[6px] bg-[#FFFF00] w-[98px] pl-[2px] rounded-[4px] text-[12px]">1 557 so'm/oyiga</p>
        <p class="mt-[6px] text-gray-700 text-[14px]">Bug'doy uni MAKFA , yuqori nav, 2 kg</p>
        <p class="mt-[6px] text-[13px] text-gray-700">⭐ 4.9(3078 sharhlar)</p>
        <p class="text-white font-bold bg-[#7000FF] w-[220px] pl-[85px] h-[30px] pt-[3px] rounded-[10px]"><i
            class="bi bi-bag-plus"></i>Ertaga</p>
      </div>
      <div>
        <img class="w-[220px] h-[300px] rounded-[10px]"
          src="https://images.uzum.uz/crgloans09cvvbjrh6cg/t_product_540_high.jpg" alt="">
        <p class="text-[#7000FF]">20 890 <i class="bi bi-credit-card-2-front-fill"></i></p>
        <p class="mt-[6px] text-gray-500 text-[13px]">21 990</p>
        <p class="mt-[6px] bg-[#FFFF00] w-[98px] pl-[2px] rounded-[4px] text-[12px]">1 557 so'm/oyiga</p>
        <p class="mt-[6px] text-gray-700 text-[14px]">Bug'doy uni MAKFA , yuqori nav, 2 kg</p>
        <p class="mt-[6px] text-[13px] text-gray-700">⭐ 4.9(3078 sharhlar)</p>
        <p class="text-white font-bold bg-[#7000FF] w-[220px] pl-[85px] h-[30px] pt-[3px] rounded-[10px]"><i
            class="bi bi-bag-plus"></i>Ertaga</p>
      </div>
      <div>
        <img class="w-[220px] h-[300px] rounded-[10px]"
          src="https://images.uzum.uz/crgloans09cvvbjrh6cg/t_product_540_high.jpg" alt="">
        <p class="text-[#7000FF]">20 890 <i class="bi bi-credit-card-2-front-fill"></i></p>
        <p class="mt-[6px] text-gray-500 text-[13px]">21 990</p>
        <p class="mt-[6px] bg-[#FFFF00] w-[98px] pl-[2px] rounded-[4px] text-[12px]">1 557 so'm/oyiga</p>
        <p class="mt-[6px] text-gray-700 text-[14px]">Bug'doy uni MAKFA , yuqori nav, 2 kg</p>
        <p class="mt-[6px] text-[13px] text-gray-700">⭐ 4.9(3078 sharhlar)</p>
        <p class="text-white font-bold bg-[#7000FF] w-[220px] pl-[85px] h-[30px] pt-[3px] rounded-[10px]"><i
            class="bi bi-bag-plus"></i>Ertaga</p>
      </div>
    </div>
    <div v-if="yana">
      <div class="ml-[130px] mt-[20px] flex items-center gap-[35px]">
        <div>
          <img class="w-[220px] h-[300px] rounded-[10px]"
            src="https://images.uzum.uz/crgloans09cvvbjrh6cg/t_product_540_high.jpg" alt="">
          <p class="text-[#7000FF]">20 890 <i class="bi bi-credit-card-2-front-fill"></i></p>
          <p class="mt-[6px] text-gray-500 text-[13px]">21 990</p>
          <p class="mt-[6px] bg-[#FFFF00] w-[98px] pl-[2px] rounded-[4px] text-[12px]">1 557 so'm/oyiga</p>
          <p class="mt-[6px] text-gray-700 text-[14px]">Bug'doy uni MAKFA , yuqori nav, 2 kg</p>
          <p class="mt-[6px] text-[13px] text-gray-700">⭐ 4.9(3078 sharhlar)</p>
          <p class="text-white font-bold bg-[#7000FF] w-[220px] pl-[85px] h-[30px] pt-[3px] rounded-[10px]"><i
              class="bi bi-bag-plus"></i>Ertaga</p>
        </div>
        <div>
          <img class="w-[220px] h-[300px] rounded-[10px]"
            src="https://images.uzum.uz/crgloans09cvvbjrh6cg/t_product_540_high.jpg" alt="">
          <p class="text-[#7000FF]">20 890 <i class="bi bi-credit-card-2-front-fill"></i></p>
          <p class="mt-[6px] text-gray-500 text-[13px]">21 990</p>
          <p class="mt-[6px] bg-[#FFFF00] w-[98px] pl-[2px] rounded-[4px] text-[12px]">1 557 so'm/oyiga</p>
          <p class="mt-[6px] text-gray-700 text-[14px]">Bug'doy uni MAKFA , yuqori nav, 2 kg</p>
          <p class="mt-[6px] text-[13px] text-gray-700">⭐ 4.9(3078 sharhlar)</p>
          <p class="text-white font-bold bg-[#7000FF] w-[220px] pl-[85px] h-[30px] pt-[3px] rounded-[10px]"><i
              class="bi bi-bag-plus"></i>Ertaga</p>
        </div>
        <div>
          <img class="w-[220px] h-[300px] rounded-[10px]"
            src="https://images.uzum.uz/crgloans09cvvbjrh6cg/t_product_540_high.jpg" alt="">
          <p class="text-[#7000FF]">20 890 <i class="bi bi-credit-card-2-front-fill"></i></p>
          <p class="mt-[6px] text-gray-500 text-[13px]">21 990</p>
          <p class="mt-[6px] bg-[#FFFF00] w-[98px] pl-[2px] rounded-[4px] text-[12px]">1 557 so'm/oyiga</p>
          <p class="mt-[6px] text-gray-700 text-[14px]">Bug'doy uni MAKFA , yuqori nav, 2 kg</p>
          <p class="mt-[6px] text-[13px] text-gray-700">⭐ 4.9(3078 sharhlar)</p>
          <p class="text-white font-bold bg-[#7000FF] w-[220px] pl-[85px] h-[30px] pt-[3px] rounded-[10px]"><i
              class="bi bi-bag-plus"></i>Ertaga</p>
        </div>
        <div>
          <img class="w-[220px] h-[300px] rounded-[10px]"
            src="https://images.uzum.uz/crgloans09cvvbjrh6cg/t_product_540_high.jpg" alt="">
          <p class="text-[#7000FF]">20 890 <i class="bi bi-credit-card-2-front-fill"></i></p>
          <p class="mt-[6px] text-gray-500 text-[13px]">21 990</p>
          <p class="mt-[6px] bg-[#FFFF00] w-[98px] pl-[2px] rounded-[4px] text-[12px]">1 557 so'm/oyiga</p>
          <p class="mt-[6px] text-gray-700 text-[14px]">Bug'doy uni MAKFA , yuqori nav, 2 kg</p>
          <p class="mt-[6px] text-[13px] text-gray-700">⭐ 4.9(3078 sharhlar)</p>
          <p class="text-white font-bold bg-[#7000FF] w-[220px] pl-[85px] h-[30px] pt-[3px] rounded-[10px]"><i
              class="bi bi-bag-plus"></i>Ertaga</p>
        </div>
        <div>
          <img class="w-[220px] h-[300px] rounded-[10px]"
            src="https://images.uzum.uz/crgloans09cvvbjrh6cg/t_product_540_high.jpg" alt="">
          <p class="text-[#7000FF]">20 890 <i class="bi bi-credit-card-2-front-fill"></i></p>
          <p class="mt-[6px] text-gray-500 text-[13px]">21 990</p>
          <p class="mt-[6px] bg-[#FFFF00] w-[98px] pl-[2px] rounded-[4px] text-[12px]">1 557 so'm/oyiga</p>
          <p class="mt-[6px] text-gray-700 text-[14px]">Bug'doy uni MAKFA , yuqori nav, 2 kg</p>
          <p class="mt-[6px] text-[13px] text-gray-700">⭐ 4.9(3078 sharhlar)</p>
          <p class="text-white font-bold bg-[#7000FF] w-[220px] pl-[85px] h-[30px] pt-[3px] rounded-[10px]"><i
              class="bi bi-bag-plus"></i>Ertaga</p>
        </div>
      </div>
      <div class="ml-[130px] mt-[20px] flex items-center gap-[35px]">
        <div>
          <img class="w-[220px] h-[300px] rounded-[10px]"
            src="https://images.uzum.uz/crgloans09cvvbjrh6cg/t_product_540_high.jpg" alt="">
          <p class="text-[#7000FF]">20 890 <i class="bi bi-credit-card-2-front-fill"></i></p>
          <p class="mt-[6px] text-gray-500 text-[13px]">21 990</p>
          <p class="mt-[6px] bg-[#FFFF00] w-[98px] pl-[2px] rounded-[4px] text-[12px]">1 557 so'm/oyiga</p>
          <p class="mt-[6px] text-gray-700 text-[14px]">Bug'doy uni MAKFA , yuqori nav, 2 kg</p>
          <p class="mt-[6px] text-[13px] text-gray-700">⭐ 4.9(3078 sharhlar)</p>
          <p class="text-white font-bold bg-[#7000FF] w-[220px] pl-[85px] h-[30px] pt-[3px] rounded-[10px]"><i
              class="bi bi-bag-plus"></i>Ertaga</p>
        </div>
        <div>
          <img class="w-[220px] h-[300px] rounded-[10px]"
            src="https://images.uzum.uz/crgloans09cvvbjrh6cg/t_product_540_high.jpg" alt="">
          <p class="text-[#7000FF]">20 890 <i class="bi bi-credit-card-2-front-fill"></i></p>
          <p class="mt-[6px] text-gray-500 text-[13px]">21 990</p>
          <p class="mt-[6px] bg-[#FFFF00] w-[98px] pl-[2px] rounded-[4px] text-[12px]">1 557 so'm/oyiga</p>
          <p class="mt-[6px] text-gray-700 text-[14px]">Bug'doy uni MAKFA , yuqori nav, 2 kg</p>
          <p class="mt-[6px] text-[13px] text-gray-700">⭐ 4.9(3078 sharhlar)</p>
          <p class="text-white font-bold bg-[#7000FF] w-[220px] pl-[85px] h-[30px] pt-[3px] rounded-[10px]"><i
              class="bi bi-bag-plus"></i>Ertaga</p>
        </div>
        <div>
          <img class="w-[220px] h-[300px] rounded-[10px]"
            src="https://images.uzum.uz/crgloans09cvvbjrh6cg/t_product_540_high.jpg" alt="">
          <p class="text-[#7000FF]">20 890 <i class="bi bi-credit-card-2-front-fill"></i></p>
          <p class="mt-[6px] text-gray-500 text-[13px]">21 990</p>
          <p class="mt-[6px] bg-[#FFFF00] w-[98px] pl-[2px] rounded-[4px] text-[12px]">1 557 so'm/oyiga</p>
          <p class="mt-[6px] text-gray-700 text-[14px]">Bug'doy uni MAKFA , yuqori nav, 2 kg</p>
          <p class="mt-[6px] text-[13px] text-gray-700">⭐ 4.9(3078 sharhlar)</p>
          <p class="text-white font-bold bg-[#7000FF] w-[220px] pl-[85px] h-[30px] pt-[3px] rounded-[10px]"><i
              class="bi bi-bag-plus"></i>Ertaga</p>
        </div>
        <div>
          <img class="w-[220px] h-[300px] rounded-[10px]"
            src="https://images.uzum.uz/crgloans09cvvbjrh6cg/t_product_540_high.jpg" alt="">
          <p class="text-[#7000FF]">20 890 <i class="bi bi-credit-card-2-front-fill"></i></p>
          <p class="mt-[6px] text-gray-500 text-[13px]">21 990</p>
          <p class="mt-[6px] bg-[#FFFF00] w-[98px] pl-[2px] rounded-[4px] text-[12px]">1 557 so'm/oyiga</p>
          <p class="mt-[6px] text-gray-700 text-[14px]">Bug'doy uni MAKFA , yuqori nav, 2 kg</p>
          <p class="mt-[6px] text-[13px] text-gray-700">⭐ 4.9(3078 sharhlar)</p>
          <p class="text-white font-bold bg-[#7000FF] w-[220px] pl-[85px] h-[30px] pt-[3px] rounded-[10px]"><i
              class="bi bi-bag-plus"></i>Ertaga</p>
        </div>
        <div>
          <img class="w-[220px] h-[300px] rounded-[10px]"
            src="https://images.uzum.uz/crgloans09cvvbjrh6cg/t_product_540_high.jpg" alt="">
          <p class="text-[#7000FF]">20 890 <i class="bi bi-credit-card-2-front-fill"></i></p>
          <p class="mt-[6px] text-gray-500 text-[13px]">21 990</p>
          <p class="mt-[6px] bg-[#FFFF00] w-[98px] pl-[2px] rounded-[4px] text-[12px]">1 557 so'm/oyiga</p>
          <p class="mt-[6px] text-gray-700 text-[14px]">Bug'doy uni MAKFA , yuqori nav, 2 kg</p>
          <p class="mt-[6px] text-[13px] text-gray-700">⭐ 4.9(3078 sharhlar)</p>
          <p class="text-white font-bold bg-[#7000FF] w-[220px] pl-[85px] h-[30px] pt-[3px] rounded-[10px]"><i
              class="bi bi-bag-plus"></i>Ertaga</p>
        </div>
      </div>
    </div>
    <div @click="yana = !yana"
      class="bg-[#E6E8ED] w-[350px] h-[40px] pl-[110px] pt-[8px] rounded-[10px] mt-[20px] ml-[580px] hover:bg-gray-300">
      <p>Yana Ko'rsatish 10</p>
    </div>
    <div class="ml-[130px] mt-[80px] flex gap-[220px]">
      <div>
        <p class="mt-[10px]">Biz haqimizda</p>
        <p class="mt-[10px] text-gray-400 text-[13px]">Topshirish punktlari</p>
        <p class="mt-[10px] text-gray-400 text-[13px]">Vakansiyalar</p>
      </div>
      <div>
        <p class="mt-[10px]">Foydalanuvchilarga</p>
        <p class="mt-[10px] text-gray-400 text-[13px]">Biz bilan bog'lanish</p>
        <p class="mt-[10px] text-gray-400 text-[13px]">Savol-javob</p>
      </div>
      <div>
        <p class="mt-[10px]">Tadbirkorlarga</p>
        <p class="mt-[10px] text-gray-400 text-[13px]">Uzumda soting</p>
        <p class="mt-[10px] text-gray-400 text-[13px]">Sotuvchi kabinetiga kirish</p>
        <p class="mt-[10px] text-gray-400 text-[13px]">Sotuvchi Punktini ochish</p>
      </div>
      <div>
        <p class="mt-[10px]">Ilova yuklab olish</p>
        <img class="w-[220px]" src="C:\Users\Islombek\Desktop\oraliq imtihon\oraliq\public\image copy 13.png" alt="">
      </div>
    </div>
    <div class="border-b border-gray-400 mt-[40px] ml-[100px] w-[1360px]"></div>
    <div class="mt-[10px] ml-[100px] flex gap-[10px]">
      <p>Maxfiylig kelishuvi</p>
      <p>Foydalanuvchi kelishuvi</p>
      <p>SHAXSIY MA'LUMOTLARNI</p>
      <p>QAYTA ISHLASH NIZOMI «UZUM MARKET» MCHJ XK</p>
      <p class="text-gray-400 text-[12px] ">«2026© XK MCHJ «UZUM MARKET». STIR 309376127. Barcha huquqlar himoyalangan»</p>
    </div>

  </body>
</template>


<style>
.mySwiper {
  margin-top: 50px;
  width: 1360px;
  height: 400px;
}
</style>