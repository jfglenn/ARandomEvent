<template>
  <div class="scrapbook">
    <NavBar id="navBar" @scrollTo="scrollToSection"></NavBar>
    <section id="homeSection">
      <PhotoPile></PhotoPile> 
    </section>
    <section id="filler">
      <span style="display:block;overflow:hidden;line-height: 0;">
        <img :src="require('@/assets/images/August2025_EngagementRings.jpg')" style="width:100%"></img>
      </span>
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
      <span>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Quisque molestie urna sit amet mi lobortis, at faucibus lorem aliquam. Nunc id est ut mi sollicitudin luctus id sit amet velit. Ut efficitur nunc id porttitor scelerisque. Morbi tempus non nibh vitae sollicitudin. Maecenas vel consectetur magna. Etiam blandit at ex vitae auctor. Curabitur a porta nibh, sed dignissim magna.

Mauris pharetra ligula blandit leo malesuada, nec auctor neque vulputate. Duis eget pulvinar leo. In porttitor rhoncus sodales. Sed varius id libero ut tincidunt. Sed congue at tortor non commodo. Maecenas tincidunt luctus est a iaculis. Praesent semper feugiat dolor, nec eleifend dui venenatis et. Praesent auctor nunc vel purus semper, ac eleifend quam placerat. Duis sagittis dignissim luctus. Mauris vitae lacus ligula. Fusce justo dui, suscipit ac nunc nec, elementum gravida est. Cras suscipit dolor sit amet enim interdum, ut porta enim scelerisque. Maecenas eu tortor non mi ultrices volutpat non eu ante. Vivamus et tellus enim. Proin sagittis sagittis lectus, sit amet efficitur sapien interdum a.

Proin sodales nisl mauris, quis posuere ex porttitor tincidunt. Nam tempor lobortis nulla, vel rutrum justo. Pellentesque id facilisis arcu. Lorem ipsum dolor sit amet, consectetur adipiscing elit. Morbi posuere congue erat, ut congue tellus posuere vel. Sed volutpat purus massa, eget gravida magna convallis et. Nam ultrices lacus id dolor ultricies ullamcorper. Class aptent taciti sociosqu ad litora torquent per conubia nostra, per inceptos himenaeos. Fusce sit amet diam in sem varius elementum quis eget mi.

Mauris sit amet elit vitae nisl scelerisque imperdiet. Fusce interdum egestas massa, quis bibendum ipsum. Nunc dignissim non nisi vitae tincidunt. Nam sem urna, lobortis vitae maximus non, interdum sit amet erat. Etiam quis tellus ac neque gravida gravida nec ac eros. Vestibulum et metus egestas, eleifend diam sed, tincidunt lacus. Suspendisse nisi massa, pulvinar sit amet nisi vitae, sollicitudin pharetra sem. Maecenas luctus, nunc sit amet congue sodales, arcu sapien lobortis justo, ut aliquam lorem sem quis quam. Curabitur posuere libero et ex posuere elementum. Praesent mattis diam a orci hendrerit, et consectetur enim feugiat.

Sed pulvinar quis diam imperdiet lacinia. Sed purus ipsum, pellentesque eu ante vitae, laoreet eleifend ante. Proin iaculis eros venenatis suscipit consequat. Integer ex ipsum, imperdiet a tempor vitae, sollicitudin ut quam. Praesent at erat et risus tincidunt congue. Proin scelerisque eleifend lacus eget elementum. Mauris sed auctor risus. Suspendisse aliquet ante turpis, a vulputate leo tempor in. Curabitur id auctor turpis. Ut pulvinar, nunc eget tincidunt viverra, enim dui aliquam neque, vitae rhoncus mauris nibh eget leo.</span>
    </section>
  </div>
</template>
<script>
import NavBar from '@/components/NavBar.vue';
import PhotoPile from '@/components/PhotoPile.vue'

import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ScrollToPlugin } from "gsap/ScrollToPlugin";
import EmbeddedRsvp from '@/components/EmbeddedRsvp.vue';

import { mapState, mapGetters, mapActions, mapMutations } from 'vuex';
gsap.registerPlugin(ScrollTrigger, ScrollToPlugin);

export default {
  components:{
    PhotoPile,
    NavBar,
    EmbeddedRsvp
  },
  data() {
    return {
      totalFrames: 10, // Change to match your image count
      frameIndex: 1,
      // envelopeFrames: [
      //   {frame: '000', top: '', body: require(`@/assets/images/envelopeFrames/Envelope_Bottom_000.png`)}
      // ]
    };
  },
  methods:{
    ...mapMutations('store',[
      'updateUserContext'
    ]),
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
            end: "+=3000",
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
    },
    initContext(){
      let isWeddingParty = localStorage.getItem('isSilva2026WeddingParty');
      if(isWeddingParty){
       isWeddingParty = JSON.parse(isWeddingParty);
        this.updateUserContext(isWeddingParty);
      }
    }
  },
  computed: {
    currentEvenlopeTopSrc(){

    },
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
    this.initContext();
  }
}
</script>
<style scoped>
#homeSection{
    background-image: url("@/assets/images/background_green_paper.jpg");
    overflow: hidden;
    background-repeat:repeat; /* prevents tiling */
    image-rendering: auto;        /* improves rendering */

}
.background-content {
  position: absolute;
  display:grid;
  grid-template-columns: [first] auto [line2] auto [line3] auto [line4] auto [end];
  grid-template-columns: auto auto;
  z-index: 0;
  width:100%;
  height:100%;
}
.frame-scroll-wrapper {
  width: 100%;
  height:4000px;
  background-image: url("@/assets/images/background_blue_paper.jpg");
  background-repeat:repeat; /* prevents tiling */
  image-rendering: auto; 
  z-index:2;
}

.frame-container {
  width:100%;
  display:flex;
  justify-content: center;
  position: sticky;
  /* top: 50%; phones */
  top: 20%; /* computers */ 

}

.frame-image {
  width: 50%;
  height: auto;
  display: block;
}

h1{
  position: sticky;
  top: 50%;
}

</style>