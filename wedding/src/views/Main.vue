<template>
  <div @click="debugScreenSize" class="scrapbook">
    <NavBar id="navBar" @scrollTo="scrollToSection"></NavBar>
    <section id="homeSection">
         {{ showScreenDim ? `${getScreenDimension()}` : ``}}
         <!-- {{ tapCount }} -->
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
         <img class="rsvp-arrow" :src="rsvpArrow"/>
        <div class="pin-wrapper">
          <div class="frame-container">
            <Envelope ref="envelope" class="frame-image" :top="envelopeTop" :background="envelopeBackground" :bottom="envelopeBottom" :showLetter="shouldShowLetter"></Envelope>
          </div>
        </div>
      </div>
    </section>
    <section id="faqsSection">
      <div class="image-container">
        <img :src="getWindowWidth() <= 540 ? `/images-compressed/blurry_long.jpg` :`/images-compressed/blurry.jpg`" style="width:100%">
        <div class="faq-wrapper">
          <AccordionMenu :items="faqs"></AccordionMenu>
        </div>
      </div>
        

    </section>
    <section id="ourStorySection">
      <div class="image-container">
        <img :src="`/images-compressed/ourStory.jpg`" style="width:100%">
      </div>
    </section>
    <section id="theWeddingPartySection">
      <div class="image-container">
        <img :src="`/images-compressed/weddingParty.jpg`" style="width:100%">
        <div class="weddingParty-wrapper">
          <!-- <h1 style="color:black">The Wedding Party</h1> -->
          <img style="width:80%" :src="require('@/assets/images/menu_black/menu_black_theWeddingParty.png')"/>
        </div>
      </div>
    </section>
    <!-- <a href="https://www.flaticon.com/free-icons/marriage" title="marriage icons">Marriage icons created by smashingstocks - Flaticon</a> -->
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
import AccordionMenu from '@/components/AccordionMenu.vue';
import TheWeddingParty from '@/components/TheWeddingParty.vue';
gsap.registerPlugin(ScrollTrigger, ScrollToPlugin);

export default {
  components:{
    PhotoPile,
    NavBar,
    Envelope,
    Countdown,
    AccordionMenu,
    TheWeddingParty
  },
  data() {
    return {
      rsvpArrow: require('@/assets/images/invitation_doodle.png'),
      tapCount: 0,
      showScreenDim: false,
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
      faqs: [
        // { question: "Where do I RSVP?", answer: "Our RSVPs are all online (scroll up to the envelope), but if you have trouble with the form or finding your name please reach out to Jessie or Ruben." },
        { question: "When is the RSVP deadline?", answer: "To help us with planning, please RSVP as soon as possible. However, the final deadline to RSVP is February 7th. If you're unable to attend, you'll be missed, but please let us know by submitting your regrets as well. Your response helps us plan accordingly." },
        { question: "What time should I arrive?", answer: "The ceremony will begin promptly at 5:30 PM. Please plan to arrive no later than 5:20 PM to allow time for parking, finding your seat, and getting settled."},
        { question: "Will your wedding be indoors or outdoors?", answer: "Our ceremony will be outside, but the reception after will be held indoors. February in Texas could be chilly, so dress accordingly. If needed, we will provide heaters." },
        { question: "Can I take pictures or videos?", answer: "We are having an unplugged ceremony. We would love for everyone to be fully present with us as we say \"I do,\", so no phones or cameras please. Once the ceremony ends, feel free to take all the photos and videos you'd like during the reception. We respectfully ask that you do not live stream our wedding at any point of the celebration." },
        { question: "Are kids invited to the wedding?", answer: "We respectfully request an adults-only celebration, with the exception of nursing babies." },
        //{ question: "What's for dinner?!", answer: "We will be serving Italian, buffet style. The main menu consists of salad, chicken parmesan, spaghetti & meatballs, julienned vegetables,and of course cake! :)" }
      ],

    };
  },
  methods:{
    ...mapMutations('store',[
      'updateUserContext'
    ]),
    debugScreenSize() {
      this.tapCount++;
      clearTimeout(this.tapTimer);
      
      this.tapTimer = setTimeout(() => {
        if (this.tapCount >= 8) this.showScreenDim = !this.showScreenDim
        this.tapCount = 0;
      }, 500);
    },  
    getScreenDimension(){
      return `${this.getWindowWidth()} x ${this.getWindowHeight()}`
    },
     getWindowWidth(){
      return window.innerWidth;
    },
    getWindowHeight(){
      return window.innerHeight;
    },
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
                //markers: true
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
              yPercent: -100,  // adjust how far up you want it to move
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
                //markers: true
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
              yPercent: -95,  // adjust how far up you want it to move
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
                //markers: true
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
              yPercent: -100,  // adjust how far up you want it to move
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
                //markers: true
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
              yPercent: -122,  // adjust how far up you want it to move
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
                //markers: true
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
}
</script>
<style scoped>
.rsvp-arrow{
  position:absolute;
  transform: rotate(50deg);
  width: 25%;
  height: auto;
  right: 65%;
  top: 2%;
}
#homeSection{
    background-color: var(--clr-dark-beige);
    /* background-color: var(--clr-light-green); */
    overflow: hidden;
    background-repeat:repeat; /* prevents tiling */
    image-rendering: auto;        /* improves rendering */

}
#faqsSection{
  overflow:visible;
}
.faq-wrapper{
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: 100%;
  width:50%;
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
  background-color: var(--clr-light-beige);
  background-repeat:repeat; /* prevents tiling */
  image-rendering: auto; 
  z-index:2;
  position:relative;
}

.frame-image {
  width: 55%;
  height: auto;
  display: block;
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
  color: var(--clr-light-beige);
  font-size: 300%;
}

.weddingParty-wrapper {
  position: absolute;
  top:10%;
  left:50%;
  transform: translate(-50%, -50%);
  /* top: 10%;
  left: 50%;
  transform: translate(-50%, -50%);
  text-align: center;
  width: 50%;
  font-size: 300%; */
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
  .faq-wrapper{
    width:80%;
  }
  .countdown-wrapper {
    font-size: 100%;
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


</style>