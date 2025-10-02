<template>
  <div class="scrapbook">
    <NavBar id="navBar" @scrollTo="scrollToSection"></NavBar>
    <section id="homeSection">
      <PhotoPile></PhotoPile> 
    </section>
    <section id="filler">
      <div class="image-container">
        <img :src="`/images-compressed/August2025_EngagementRings.jpg`" style="width:100%">
        <div class="countdown-wrapper">
          <Countdown target-date="2026-02-21T00:00:00" />
        </div>
      </div>
    </section>
    <section id="rsvpSection"> 
      <div class="frame-scroll-wrapper">
        <div class="pin-wrapper">
          <div class="frame-container">
            <Envelope ref="envelope" class="frame-image" :top="envelopeTop" :background="envelopeBackground" :bottom="envelopeBottom" :showLetter="shouldShowLetter"></Envelope>
            <!-- <img :src="paddedFrameIndex" class="frame-image" ref="image"/> -->
            <h1>hi</h1>
          </div>
        </div>
        
      </div>
    </section>
    <section id="faqs">
      <p>You got questions, I may have answers</p>
    </section>
    <!-- <section id="thebigdaySection">
      <span>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Quisque molestie urna sit amet mi lobortis, at faucibus lorem aliquam. Nunc id est ut mi sollicitudin luctus id sit amet velit. Ut efficitur nunc id porttitor scelerisque. Morbi tempus non nibh vitae sollicitudin. Maecenas vel consectetur magna. Etiam blandit at ex vitae auctor. Curabitur a porta nibh, sed dignissim magna.

Mauris pharetra ligula blandit leo malesuada, nec auctor neque vulputate. Duis eget pulvinar leo. In porttitor rhoncus sodales. Sed varius id libero ut tincidunt. Sed congue at tortor non commodo. Maecenas tincidunt luctus est a iaculis. Praesent semper feugiat dolor, nec eleifend dui venenatis et. Praesent auctor nunc vel purus semper, ac eleifend quam placerat. Duis sagittis dignissim luctus. Mauris vitae lacus ligula. Fusce justo dui, suscipit ac nunc nec, elementum gravida est. Cras suscipit dolor sit amet enim interdum, ut porta enim scelerisque. Maecenas eu tortor non mi ultrices volutpat non eu ante. Vivamus et tellus enim. Proin sagittis sagittis lectus, sit amet efficitur sapien interdum a.

Proin sodales nisl mauris, quis posuere ex porttitor tincidunt. Nam tempor lobortis nulla, vel rutrum justo. Pellentesque id facilisis arcu. Lorem ipsum dolor sit amet, consectetur adipiscing elit. Morbi posuere congue erat, ut congue tellus posuere vel. Sed volutpat purus massa, eget gravida magna convallis et. Nam ultrices lacus id dolor ultricies ullamcorper. Class aptent taciti sociosqu ad litora torquent per conubia nostra, per inceptos himenaeos. Fusce sit amet diam in sem varius elementum quis eget mi.

Mauris sit amet elit vitae nisl scelerisque imperdiet. Fusce interdum egestas massa, quis bibendum ipsum. Nunc dignissim non nisi vitae tincidunt. Nam sem urna, lobortis vitae maximus non, interdum sit amet erat. Etiam quis tellus ac neque gravida gravida nec ac eros. Vestibulum et metus egestas, eleifend diam sed, tincidunt lacus. Suspendisse nisi massa, pulvinar sit amet nisi vitae, sollicitudin pharetra sem. Maecenas luctus, nunc sit amet congue sodales, arcu sapien lobortis justo, ut aliquam lorem sem quis quam. Curabitur posuere libero et ex posuere elementum. Praesent mattis diam a orci hendrerit, et consectetur enim feugiat.

Sed pulvinar quis diam imperdiet lacinia. Sed purus ipsum, pellentesque eu ante vitae, laoreet eleifend ante. Proin iaculis eros venenatis suscipit consequat. Integer ex ipsum, imperdiet a tempor vitae, sollicitudin ut quam. Praesent at erat et risus tincidunt congue. Proin scelerisque eleifend lacus eget elementum. Mauris sed auctor risus. Suspendisse aliquet ante turpis, a vulputate leo tempor in. Curabitur id auctor turpis. Ut pulvinar, nunc eget tincidunt viverra, enim dui aliquam neque, vitae rhoncus mauris nibh eget leo.</span>
    </section> -->
    <a href="https://www.flaticon.com/free-icons/marriage" title="marriage icons">Marriage icons created by smashingstocks - Flaticon</a>
  </div>
</template>
<script>
import NavBar from '@/components/NavBar.vue';
import PhotoPile from '@/components/PhotoPile.vue'

import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ScrollToPlugin } from "gsap/ScrollToPlugin";

import { mapState, mapGetters, mapActions, mapMutations } from 'vuex';
import Envelope from '@/components/Envelope.vue';
import Countdown from '@/components/Countdown.vue';
gsap.registerPlugin(ScrollTrigger, ScrollToPlugin);

export default {
  components:{
    PhotoPile,
    NavBar,
    Envelope,
    Countdown
  },
  data() {
    return {
      mm: null,
      totalFrames: 10, // Change to match your image count
      frameIndex: 1,
      envelopeFrames: [
        {frame: '001', top: '', background: '', bottom: this.envelopeBottomSrc('001'), showLetter: false},
        {frame: '002', top: '', background: '', bottom: this.envelopeBottomSrc('002'), showLetter: false},
        {frame: '003', top: '', background: '', bottom: this.envelopeBottomSrc('003'), showLetter: false},
        {frame: '004', top: this.envelopeTopSrc('001'), background: this.envelopeBackgroundSrc(), bottom: this.envelopeBottomSrc('004'), showLetter: true},
        {frame: '005', top: this.envelopeTopSrc('002'), background: this.envelopeBackgroundSrc(), bottom: this.envelopeBottomSrc('005'), showLetter: true},
        {frame: '006', top: this.envelopeTopSrc('003'), background: this.envelopeBackgroundSrc(), bottom: this.envelopeBottomSrc('006'), showLetter: true},
        {frame: '007', top: this.envelopeTopSrc('004'), background: this.envelopeBackgroundSrc(), bottom: this.envelopeBottomSrc('007'), showLetter: true},
        {frame: '008', top: this.envelopeTopSrc('005'), background: this.envelopeBackgroundSrc(), bottom: this.envelopeBottomSrc('008'), showLetter: true},
        {frame: '009', top: this.envelopeTopSrc('006'), background: this.envelopeBackgroundSrc(), bottom: this.envelopeBottomSrc('009'), showLetter: true},
        {frame: '010', top: this.envelopeTopSrc('001'), background: this.envelopeBackgroundSrc(), bottom: this.envelopeBottomSrc('010'), showLetter: true},
      ],
      
    };
  },
  methods:{
    ...mapMutations('store',[
      'updateUserContext'
    ]),
    envelopeTopSrc(frame){
      return `/images-compressed/envelopeFrames/envelope_top/Envelope_Top_${frame}.png`;
    },
    envelopeBackgroundSrc(){
      return `/images-compressed/envelopeFrames/Envelope_Background.png`;
    },
    envelopeBottomSrc(frame){
      return `/images-compressed/envelopeFrames/envelope_bottom/Envelope_Bottom_${frame}.png`;
    },
    scrollToSection(page) {
      const sectionId = `${page}Section`; // Remove the # here
      const targetElement = document.getElementById(sectionId);
      
      if (!targetElement) {
        console.warn(`Element with ID ${sectionId} not found`);
        return;
      }

      // Check if this is a mobile device
      const isMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent) || window.innerWidth <= 768;
      
      if (isMobile) {
        // For mobile: Use native scrollIntoView with fallback
        try {
          // First try the modern approach
          targetElement.scrollIntoView({
            behavior: 'smooth',
            block: 'start',
            inline: 'nearest'
          });
          
          // Fallback for older mobile browsers
          setTimeout(() => {
            const rect = targetElement.getBoundingClientRect();
            const elementTop = rect.top + window.pageYOffset;
            
            // Use native smooth scroll if GSAP doesn't work
            if (Math.abs(window.pageYOffset - elementTop) > 50) {
              window.scrollTo({
                top: elementTop,
                behavior: 'smooth'
              });
            }
          }, 100);
          
        } catch (error) {
          // Ultimate fallback - instant scroll
          const rect = targetElement.getBoundingClientRect();
          const elementTop = rect.top + window.pageYOffset;
          window.scrollTo(0, elementTop);
        }
      } else {
        // For desktop: Use GSAP as before
        gsap.to(window, {
          duration: 1,
          scrollTo: { y: `#${sectionId}`, autoKill: true },
          ease: "power1.out",
        });
      }
    },
    initScrollAnimation() {
      this.$nextTick(() => {
        const obj = { frame: 1 };
        ScrollTrigger.matchMedia({
          // Default (desktop and larger)
          "(min-width: 1025px)": () => {
              let timeline = gsap.timeline({
              scrollTrigger:{
                trigger: '.frame-scroll-wrapper',
                start: "top top",
                end: "+=800",
                scrub: true,
                pin: '.pin-wrapper',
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
                this.frameIndex =  Math.floor(obj.frame);
              }
            });

            gsap.to(this.$refs.envelope.$refs.lettertest, {
              yPercent: -130,  // adjust how far up you want it to move
              ease: "power3.in",
              scrollTrigger: {
                trigger: ".frame-scroll-wrapper",
                start: "top top",
                end: "+=700",  
                scrub: true,        
              }
            }, 0); 
          },
          "(min-width: 821px) and (max-width: 1024px)": () => {
              let timeline = gsap.timeline({
              scrollTrigger:{
                trigger: '.frame-scroll-wrapper',
                start: "top center",
                end: "+=600",
                scrub: true,
                pin: '.pin-wrapper',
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
                this.frameIndex =  Math.floor(obj.frame);
              }
            });

            gsap.to(this.$refs.envelope.$refs.lettertest, {
              yPercent: -130,  // adjust how far up you want it to move
              ease: "power3.in",
              scrollTrigger: {
                trigger: ".frame-scroll-wrapper",
                start: "top center",
                end: "+=500",  
                scrub: true,        
              }
            }, 0); 
          },
           "(min-width: 541px) and (max-width: 820px)": () => {
              let timeline = gsap.timeline({
              scrollTrigger:{
                trigger: '.frame-scroll-wrapper',
                start: "top center",
                end: "+=400",
                scrub: true,
                pin: '.pin-wrapper',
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
                this.frameIndex =  Math.floor(obj.frame);
              }
            });

            gsap.to(this.$refs.envelope.$refs.lettertest, {
              yPercent: -140,  // adjust how far up you want it to move
              ease: "power3.in",
              scrollTrigger: {
                trigger: ".frame-scroll-wrapper",
                start: "top center",
                end: "+=300",  
                scrub: true,        
              }
            }, 0); 
          },
          "(min-width: 413px) and (max-width: 540px)": () => {
              let timeline = gsap.timeline({
              scrollTrigger:{
                trigger: '.frame-scroll-wrapper',
                start: "top center",
                end: "+=200",
                scrub: true,
                pin: '.pin-wrapper',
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
                this.frameIndex =  Math.floor(obj.frame);
              }
            });

            gsap.to(this.$refs.envelope.$refs.lettertest, {
              yPercent: -155,  // adjust how far up you want it to move
              ease: "power3.in",
              scrollTrigger: {
                trigger: ".frame-scroll-wrapper",
                start: "top center",
                end: "+=150",  
                scrub: true,        
              }
            }, 0); 
          },
          "(min-width: 0px) and (max-width: 412px)": () => {
              let timeline = gsap.timeline({
              scrollTrigger:{
                trigger: '.frame-scroll-wrapper',
                start: "top center",
                end: "+=200",
                scrub: true,
                pin: '.pin-wrapper',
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
                this.frameIndex =  Math.floor(obj.frame);
              }
            });

            gsap.to(this.$refs.envelope.$refs.lettertest, {
              yPercent: -160,  // adjust how far up you want it to move
              ease: "power3.in",
              scrollTrigger: {
                trigger: ".frame-scroll-wrapper",
                start: "top center",
                end: "+=150",  
                scrub: true,        
              }
            }, 0); 
          },
        });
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
    envelopeTop(){
      let paddedFrameIndex = this.paddedFrameIndex;

      let envelopeFrame = this.envelopeFrames.find(ef => ef.frame == paddedFrameIndex);
      return envelopeFrame.top;
    },
    envelopeBackground(){
      let paddedFrameIndex = this.paddedFrameIndex;

      let envelopeFrame = this.envelopeFrames.find(ef => ef.frame == paddedFrameIndex);
      return envelopeFrame.background;
    },
    envelopeBottom(){
      let paddedFrameIndex = this.paddedFrameIndex;

      let envelopeFrame = this.envelopeFrames.find(ef => ef.frame == paddedFrameIndex);
      return envelopeFrame.bottom;
    },
    shouldShowLetter(){
      let paddedFrameIndex = this.paddedFrameIndex;

      let show = this.envelopeFrames.find(ef => ef.frame == paddedFrameIndex).showLetter;
      return show;
    },
    paddedFrameIndex(){
      const paddedNumber = this.frameIndex.toString().padStart(3, "0");
      // return require(`@/assets/images/envelopeFrames/Envelope_Bottom_${paddedNumber}.png`);
      return paddedNumber;
    },
    currentFrameSrc() {
      
    },
  },
  mounted(){
    let urboobs = 2
    if (urboobs >= 2)
    console.log ("nice")
    this.initScrollAnimation();
    this.initContext();
  },
  // Don't forget to clean up on component destroy
  // beforeDestroy() {
  //   if (this.mm) {
  //     this.mm.revert();
  //   }
  // }
}
</script>
<style scoped>
#homeSection{
    /* background-image: url("/images/background_green_paper.jpg"); */
    background-color: var(--clr-beige);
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
  height:1800px;
  /* background-image: url("/images/background_blue_paper.jpg"); */
  background-color: var(--clr-light-green);
  background-repeat:repeat; /* prevents tiling */
  image-rendering: auto; 
  z-index:2;
}

.frame-image {
  width: 55%;
  height: auto;
  display: block;
}

@media (max-width: 1024px) {
  .frame-image {
    width: 100%;
  }
}

@media (max-width: 1300px) {
  .frame-scroll-wrapper {
    height:1550px;
  }
}

@media (max-width: 1210px) {
  .frame-scroll-wrapper {
    height:1550px;
  }
}

@media (max-width: 820px) {
  .frame-scroll-wrapper {
    height:1200px;
  }
}

@media (max-width: 540px) {
  .frame-scroll-wrapper {
    height:700px;
  }
}

@media (max-width: 430px) { /* iPhone 14 pro max */
  .frame-scroll-wrapper {
    height:600px;
  }
}

@media (max-width: 360px) { /* samsung galaxy s8+ */
  .frame-scroll-wrapper {
    height:550px;
  }
}

.pin-wrapper {
  position: relative; /* establishes a positioning context */
     /* or however tall you want the pinned element to be */
}

.frame-container {
  width: 100%;
  display: flex;
  justify-content: center;
  position: relative; /* NOT sticky */
  top: auto; /* Remove this */
}



@media (max-width: 480px) {
  .frame-image {
    width: 100%;
    /* margin-top:30%; */
    height:100px;
  }
}

/* h1{
  position: sticky;
  top: 50%;
} */

.image-container {
  display: block;
  position: relative;
  line-height: 0; /* keep your existing style */
  overflow: hidden;
}

.countdown-wrapper {
  position: absolute;
  top: 55%;
  left: 50%;
  transform: translate(-50%, -50%);
  text-align: center;
  width: 100%;
}

</style>