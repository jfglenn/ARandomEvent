<template>
  <div class="scrapbook">


    <PhotoPile></PhotoPile>


    <div class="frame-scroll-wrapper">
      <!-- <div class="spacer-top"></div> -->

      <div class="frame-container">
        <!-- <img :src="currentFrameSrc" class="frame-image" ref="image" /> -->
         <h1>hi</h1>
      </div>

      <!-- <div class="spacer-bottom"></div> -->
    </div>


  </div>
</template>
<script>
import PhotoPile from '@/components/PhotoPile.vue'

import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
gsap.registerPlugin(ScrollTrigger);

export default {
  components:{
    PhotoPile
  },
  data() {
    return {
      totalFrames: 4, // Change to match your image count
      frameIndex: 1,
    };
  },
  methods:{
    initScrollAnimation() {
      this.$nextTick(() => {
        const obj = { frame: 0 };

        let timeline = gsap.timeline({
          scrollTrigger:{
            trigger: this.$el,
            start: "top top",
            end: "bottom bottom",
            scrub: true,
          }
        })


        timeline.to()

        gsap.to(obj, {
          frame: this.totalFrames - 1,
          snap: "frame",
          ease: "none",
          scrollTrigger: {
            trigger: this.$el,
            start: "top top",
            end: "bottom bottom",
            scrub: true,
          },
          onUpdate: () => {
            this.frameIndex = obj.frame;
          },
        });
      });
    }
  },
  computed: {
    currentFrameSrc() {
      const paddedNumber = this.frameIndex.toString().padStart(2, "0");
      return require(`@/assets/images/animation_${paddedNumber}.jpg`);
    },
  },
  mounted(){
let urboobs = 2
if (urboobs >= 2)
console.log ("nice")
this.initScrollAnimation();
  }
}
</script>
<style scoped>
.frame-scroll-wrapper {
  width: 100%;
  height:2000px;
}

.spacer-top,
.spacer-bottom {
  height: 100vh;
  background: #f0f0f0;
}

.frame-container {
  height: 100%;
}

.frame-image {
  max-width: 100%;
  height: auto;
  display: block;
}

h1{
  position: sticky;
  top: 50%;
}
</style>