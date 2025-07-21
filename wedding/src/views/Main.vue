<template>
  <div class="scrapbook">
    <NavBar id="navBar" @scrollTo="scrollToSection"></NavBar>
    <section id="homeSection">
      <PhotoPile></PhotoPile> 
    </section>
    <section id="rsvpSection">
      <div class="frame-scroll-wrapper">
        <div class="frame-container">
          <img :src="currentFrameSrc" class="frame-image" ref="image"/>
          <h1>hi</h1>
        </div>
      </div>
    </section>
    <section id="thebigdaySection">
      <p>hello hello hello</p>
    </section>
  </div>
</template>
<script>
import NavBar from '@/components/NavBar.vue';
import PhotoPile from '@/components/PhotoPile.vue'

import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ScrollToPlugin } from "gsap/ScrollToPlugin";
gsap.registerPlugin(ScrollTrigger, ScrollToPlugin);

export default {
  components:{
    PhotoPile,
    NavBar
  },
  data() {
    return {
      totalFrames: 10, // Change to match your image count
      frameIndex: 1,
    };
  },
  methods:{
    scrollToSection(page) {
      const sectionId = `#${page}Section`
      // const pageSectionElement = document.getElementById(sectionId);
      // const rect = pageSectionElement.getBoundingClientRect();
      // const elYPos = rect.top + window.scrollY

      gsap.to(window, {
        duration: 1,
        scrollTo: { y: sectionId, autoKill: true },
        ease: "power1.out",
      });
    },
    initScrollAnimation() {
      this.$nextTick(() => {
        const obj = { frame: 1 };

        let timeline = gsap.timeline({
          scrollTrigger:{
            trigger: '.frame-scroll-wrapper',
            start: "top top",
            end: "+=2000",
            scrub: true,
            markers: true
          }
        })

         // Animate the frame object
        timeline.to(obj, {
          frame: this.totalFrames - 1, // Animate from 0 to your max frame
          duration: 1,
          ease: "none",
          onUpdate: () => {
            // Update the frame source on each animation tick
            this.frameIndex =  Math.floor(obj.frame);;
          }
        });


        timeline.to('.frame-scroll-wrapper', {
          // x: 200,
        }, 0)


      });
    }
  },
  computed: {
    currentFrameSrc() {
      // debugger
      const paddedNumber = this.frameIndex.toString().padStart(3, "0");
      return require(`@/assets/images/envelopeFrames/Envelope_Bottom_${paddedNumber}.png`);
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
<style>
.frame-scroll-wrapper {
  width: 100%;
  height:4000px;
  background-color: blue;
}

.frame-container {
  width:100%;
  display:flex;
  justify-content: center;
  position: sticky;
  top: 10%;
}

.frame-image {
  width: 500px;
  height: auto;
  display: block;
}

h1{
  position: sticky;
  top: 50%;
}
</style>