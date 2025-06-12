<template>
  <div class="scrapbook">


    <PhotoPile></PhotoPile>


    <div class="frame-scroll-wrapper">
      <!-- <div class="spacer-top"></div> -->

      <div class="frame-container">
        <img :src="currentFrameSrc" class="frame-image" ref="image" />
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
            trigger: '.frame-scroll-wrapper',
            start: "top top",
            end: "bottom top",
            scrub: true,
            markers: true
          }
        })

         // Animate the frame object
        timeline.to(obj, {
          frame: frameCount - 1, // Animate from 0 to your max frame
          duration: 1,
          ease: "none",
          onUpdate: () => {
            // Update the frame source on each animation tick
            this.frameIndex = obj.frame;
          }
        });


        timeline.to('.frame-scroll-wrapper', {
          x: 200,
        }, 0)


      });
    }
  },
  computed: {
    currentFrameSrc() {
      // debugger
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
  width: 500px;
  height: auto;
  display: block;
  position: sticky;
  top: 10%;
}

h1{
  position: sticky;
  top: 50%;
}
</style>