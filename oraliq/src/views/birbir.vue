<script setup>
import { ref, computed, onMounted } from 'vue';
import TheWelcome from '../components/TheWelcome.vue'
</script>
<template>

  <body>
    <nav class="bg-[#B8057D] w-[100%0] h-[50px] flex items-center">
      <img class="w-[90px] h-[40px] ml-[120px]"
        src="C:\Users\Islombek\Desktop\oraliq imtihon\oraliq\public\image copy 14.png" alt="">
      <div class="ml-[900px] flex gap-[10px]">
        <i class="bi bi-send-fill"></i>
        <p>Barcha Mintaqalar</p>
      </div>
      <img class="w-[50px] h-[50px]" src="C:\Users\Islombek\Desktop\oraliq imtihon\oraliq\public\image copy 15.png"
        alt="">
      <p>UZ</p>
      <i class="bi bi-chevron-down ml-[10px] "></i>
    </nav>
    <div class="flex mt-[20px] ml-[120px] gap-[10px]">
      <div class="flex bg-[#B8057D] w-[200px] h-[60px] pl-[40px] pt-[17px] gap-[5px] font-[600]  rounded-[15px] ">
        <i class="bi bi-list"></i>
        <p>Kategoriyalar</p>
      </div>
      <input class="w-[500px] h-[60px] pl-[25px] rounded-[10px]" type="search" placeholder="iphone 15 Pro topish">
      <i class="bi bi-search bg-[#B8057D] w-[60px] h-[60px] rounded-[10px] pl-[20px] pt-[15px] text-[20px]"></i>
      <div class="flex gap-[35px]">
        <div>
          <i class="bi bi-heart  w-[60px] h-[60px] rounded-[10px] pl-[20px] pt-[15px] text-[20px]"></i>
          <p>Sevimlilar</p>
        </div>
        <div>
          <i class="bi bi-megaphone  w-[60px] h-[60px] rounded-[10px] pl-[20px] pt-[15px] text-[20px]"></i>
          <p class="pl-[10px]">Elonlar</p>
        </div>
        <div>
          <i class="bi bi-chat-left-dots  w-[60px] h-[60px] rounded-[10px] pl-[20px] pt-[15px] text-[20px]"></i>
          <p class="pl-[4px]">Xabarlar</p>
        </div>
        <div>
          <i class="bi bi-person  w-[60px] h-[60px] rounded-[10px] pl-[20px] pt-[15px] text-[20px]"></i>
          <p class="pl-[12px]">Kirish</p>
        </div>
        <div class="flex bg-[#B8057D] w-[80px] h-[40px] rounded-[10px] pl-[10px] pt-[6px] mt-[10px]">
          <p>Sotish</p>
          <i class="bi bi-plus-lg"></i>
        </div>
      </div>
    </div>
    <p class="text-[35px] font-[700] ml-[120px] mt-[30px]">E'lonlar Taxtasi</p>
    <div class="ml-[120px] mt-[20px] text-black flex gap-[10px]">
      <div class="bg-[#F2F2F2] w-[170px] h-[100px] rounded-[10px]">
        <p class="ml-[10px] pt-[5px]">Elektronika</p>
      </div>
      <div class="bg-[#F2F2F2] w-[170px] h-[100px] rounded-[10px]">
        <p class="ml-[10px] pt-[5px]">Elektronika</p>
      </div>
      <div class="bg-[#F2F2F2] w-[170px] h-[100px] rounded-[10px]">
        <p class="ml-[10px] pt-[5px]">Elektronika</p>
      </div>
      <div class="bg-[#F2F2F2] w-[170px] h-[100px] rounded-[10px]">
        <p class="ml-[10px] pt-[5px]">Elektronika</p>
      </div>
      <div class="bg-[#F2F2F2] w-[170px] h-[100px] rounded-[10px]">
        <p class="ml-[10px] pt-[5px]">Elektronika</p>
      </div>
      <div class="bg-[#F2F2F2] w-[170px] h-[100px] rounded-[10px]">
        <p class="ml-[10px] pt-[5px]">Elektronika</p>
      </div>
      <div class="bg-[#F2F2F2] w-[170px] h-[100px] rounded-[10px]">
        <p class="ml-[10px] pt-[5px]">Elektronika</p>
      </div>
    </div>
    <div class="ml-[120px] mt-[20px] text-black flex gap-[10px]">
      <div class="bg-[#F2F2F2] w-[170px] h-[100px] rounded-[10px]">
        <p class="ml-[10px] pt-[5px]">Elektronika</p>
      </div>
      <div class="bg-[#F2F2F2] w-[170px] h-[100px] rounded-[10px]">
        <p class="ml-[10px] pt-[5px]">Elektronika</p>
      </div>
      <div class="bg-[#F2F2F2] w-[170px] h-[100px] rounded-[10px]">
        <p class="ml-[10px] pt-[5px]">Elektronika</p>
      </div>
      <div class="bg-[#F2F2F2] w-[170px] h-[100px] rounded-[10px]">
        <p class="ml-[10px] pt-[5px]">Elektronika</p>
      </div>
      <div class="bg-[#F2F2F2] w-[170px] h-[100px] rounded-[10px]">
        <p class="ml-[10px] pt-[5px]">Elektronika</p>
      </div>
      <div class="bg-[#F2F2F2] w-[170px] h-[100px] rounded-[10px]">
        <p class="ml-[10px] pt-[5px]">Elektronika</p>
      </div>
      <div class="bg-[#F2F2F2] w-[170px] h-[100px] rounded-[10px]">
        <p class="ml-[10px] pt-[5px]">Elektronika</p>
      </div>
    </div>
    <div class="bg-[#F4DCFF] w-[1250px] h-[70px] ml-[120px] mt-[40px] rounded-[10px] flex text-[#670649]">
      <p class="text-[25px] font-[600] pt-[15px] pl-[20px]">Soting va pul Ishlang</p>
      <img class="w-[500px] ml-[242px]" src="C:\Users\Islombek\Desktop\oraliq imtihon\oraliq\public\image copy 16.png"
        alt="">
      <div
        class="flex bg-[#B8057D] text-white mt-[5px] ml-[37px] w-[200px] h-[60px] pl-[40px] pt-[17px] gap-[5px] font-[600]  rounded-[15px] ">
        <p>E'lon joylashtirish</p>
        <i class="bi bi-plus-lg"></i>
      </div>
    </div>
    <p class="text-[35px] font-[700] ml-[120px] mt-[30px]">Qiziqarli</p>
    <div class="ml-[120px] mt-[30px] flex gap-[10px]">
      <div>
        <div>
          <img class="rounded-[15px] w-[242px]"
            src="C:\Users\Islombek\Desktop\oraliq imtihon\oraliq\public\image copy 17.png" alt="">
        </div>
        <p class="text-[20px]">1 500 000 so'm</p>
        <p>Ресепшен</p>
        <p class="text-gray-400">Toshkent</p>
        <p class="text-gray-400">06.01.2026,13:55</p>
      </div>
      <div>
        <div>
          <img class="rounded-[15px] w-[242px]"
            src="C:\Users\Islombek\Desktop\oraliq imtihon\oraliq\public\image copy 17.png" alt="">
        </div>
        <p class="text-[20px]">1 500 000 so'm</p>
        <p>Ресепшен</p>
        <p class="text-gray-400">Toshkent</p>
        <p class="text-gray-400">06.01.2026,13:55</p>
      </div>
      <div>
        <div>
          <img class="rounded-[15px] w-[242px]"
            src="C:\Users\Islombek\Desktop\oraliq imtihon\oraliq\public\image copy 17.png" alt="">
        </div>
        <p class="text-[20px]">1 500 000 so'm</p>
        <p>Ресепшен</p>
        <p class="text-gray-400">Toshkent</p>
        <p class="text-gray-400">06.01.2026,13:55</p>
      </div>
      <div>
        <div>
          <img class="rounded-[15px] w-[242px]"
            src="C:\Users\Islombek\Desktop\oraliq imtihon\oraliq\public\image copy 17.png" alt="">
        </div>
        <p class="text-[20px]">1 500 000 so'm</p>
        <p>Ресепшен</p>
        <p class="text-gray-400">Toshkent</p>
        <p class="text-gray-400">06.01.2026,13:55</p>
      </div>
      <div>
        <div>
          <img class="rounded-[15px] w-[242px]"
            src="C:\Users\Islombek\Desktop\oraliq imtihon\oraliq\public\image copy 17.png" alt="">
        </div>
        <p class="text-[20px]">1 500 000 so'm</p>
        <p>Ресепшен</p>
        <p class="text-gray-400">Toshkent</p>
        <p class="text-gray-400">06.01.2026,13:55</p>
      </div>
    </div>
    <div class="ml-[120px] mt-[30px] flex gap-[10px]">
      <div>
        <div>
          <img class="rounded-[15px] w-[242px]"
            src="C:\Users\Islombek\Desktop\oraliq imtihon\oraliq\public\image copy 17.png" alt="">
        </div>
        <p class="text-[20px]">1 500 000 so'm</p>
        <p>Ресепшен</p>
        <p class="text-gray-400">Toshkent</p>
        <p class="text-gray-400">06.01.2026,13:55</p>
      </div>
      <div>
        <div>
          <img class="rounded-[15px] w-[242px]"
            src="C:\Users\Islombek\Desktop\oraliq imtihon\oraliq\public\image copy 17.png" alt="">
        </div>
        <p class="text-[20px]">1 500 000 so'm</p>
        <p>Ресепшен</p>
        <p class="text-gray-400">Toshkent</p>
        <p class="text-gray-400">06.01.2026,13:55</p>
      </div>
      <div>
        <div>
          <img class="rounded-[15px] w-[242px]"
            src="C:\Users\Islombek\Desktop\oraliq imtihon\oraliq\public\image copy 17.png" alt="">
        </div>
        <p class="text-[20px]">1 500 000 so'm</p>
        <p>Ресепшен</p>
        <p class="text-gray-400">Toshkent</p>
        <p class="text-gray-400">06.01.2026,13:55</p>
      </div>
      <div>
        <div>
          <img class="rounded-[15px] w-[242px]"
            src="C:\Users\Islombek\Desktop\oraliq imtihon\oraliq\public\image copy 17.png" alt="">
        </div>
        <p class="text-[20px]">1 500 000 so'm</p>
        <p>Ресепшен</p>
        <p class="text-gray-400">Toshkent</p>
        <p class="text-gray-400">06.01.2026,13:55</p>
      </div>
      <div>
        <div>
          <img class="rounded-[15px] w-[242px]"
            src="C:\Users\Islombek\Desktop\oraliq imtihon\oraliq\public\image copy 17.png" alt="">
        </div>
        <p class="text-[20px]">1 500 000 so'm</p>
        <p>Ресепшен</p>
        <p class="text-gray-400">Toshkent</p>
        <p class="text-gray-400">06.01.2026,13:55</p>
      </div>
    </div>
  </body>

</template>