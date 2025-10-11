<template>
  <div class="collage-container" :style="{ height: remainingHeight }">
    
    <!-- Animated group of photos using transition-group -->
    <div name="photo" class="photo-group">
      <!-- Render each photo with position and drag handlers -->
      <div
        v-for="(photo, index) in getDisplayedPhotos"
        :key="photo.id"
        class="photo animate"           
        :style="getPhotoStyle(photo, index)"
        @pointerdown.prevent="startPointer($event, photo.id)"
      >
      <!-- {{ index }} -->
        <!-- <img :src="photo.src" @contextmenu.prevent="preventRightClick"/> -->
      <picture v-show="!photo.loading">
        <source
          v-if="photo.src.endsWith('.png')"
          :srcset="photo.src.replace('.png', '.webp')"
          type="image/webp"
        />
        <source
          v-if="photo.src.endsWith('.jpg') || photo.src.endsWith('.jpeg')"
          :srcset="photo.src.replace(/\.jpe?g$/, '.webp')"
          type="image/webp"
        />
        <img @load="photo.loading = false" :src="photo.src" @contextmenu.prevent="preventRightClick" />
      </picture>


      </div>
    </div>

    <div v-if="lightboxActive" class="lightbox" @click="closeLightbox">
      <img
        :src="getPhotoById(focusedId).src"
        class="lightbox-image"
        :class="{ zoomed: isZoomed }"
        @click.stop="toggleZoom"
      />
    </div>

  </div>
</template>

<script>
export default {
  name: "PhotoCollageIntro",
  data() {
    return {
      // All available photos
      allPhotos: [
        //{ id: 1 , src: `/images-compressed/May2024_BikingDay.jpg`, loading: true },
        { id: 1 , src: `/images-compressed/April2023_ThirdAnniversaryZooSelfie.jpg`, loading: true },
        { id: 2 , src: `/images-compressed/December2021_ZachAndAbbyWeddingGettingReady.jpg`, loading: true },
        { id: 3 , src: `/images-compressed/March2025_LightboxHorsePhotoshoot.jpg`, loading: true },
        { id: 4 , src: `/images-compressed/April2022_SecondAnniversaryKayak.jpg`, loading: true },
        { id: 5 , src: `/images-compressed/January2025_SWM.jpg`, loading: true },
        { id: 6 , src: `/images-compressed/May2023_RubenGraduation.jpg`, loading: true },
        { id: 7 , src: `/images-compressed/August2022_CarSelfie.jpg`, loading: true },
        { id: 8 , src: `/images-compressed/August2022_PadreIsland.jpg`, loading: true },
        { id: 9 , src: `/images-compressed/March2021_PiadaDate.jpg`, loading: true },
        { id: 10, src: `/images-compressed/transparents/transparent_December2024_Christmas.png`, loading: true },
        { id: 11, src: `/images-compressed/transparents/transparent_letter2.png`, loading: true },
        { id: 12, src: `/images-compressed/transparents/transparent_chaosWalking.png`, loading: true },
        { id: 13, src: `/images-compressed/September2025_PosedSilvasWedding.jpg`, loading: true },
        { id: 14, src: `/images-compressed/transparents/transparent_June2021_SwimDay.png`, loading: true },
        { id: 15, src: `/images-compressed/transparents/transparent_November2024_TurkeyHillBlurry.png`, loading: true },
        { id: 16, src: `/images-compressed/transparents/transparent_piadaReceipt.png`, loading: true },
        { id: 17, src: `/images-compressed/August2025_EngagementPost.jpg`, loading: true },
        { id: 18, src: `/images-compressed/transparents/transparent_November2024_TurkeyHill.png`, loading: true },
        { id: 19, src: `/images-compressed/transparents/transparent_bobaReceipt.png`, loading: true },
        { id: 20, src: `/images-compressed/transparents/transparent_azalea.png`, loading: true },
        { id: 21, src: `/images-compressed/August2025_EngagementPrep.jpg`, loading: true },
        { id: 22, src: `/images-compressed/transparents/transparent_star_pile.png`, loading: true },
        { id: 23, src: `/images-compressed/September2025_SweetSilvasWedding.jpg`, loading: true },
        
        { id: 24, src: `/images-compressed/transparents/transparent_bracelet.png`, loading: true },
        { id: 25, src: `/images-compressed/transparents/transparent_August2022_PadreIslandRubenBeachPolaroid.png`, loading: true },
        { id: 26, src: `/images-compressed/transparents/transparent_August2022_PadreIslandRubenAndJessieBeachPolaroid.png`, loading: true },
        { id: 27, src: `/images-compressed/transparents/transparent_LemanceWedding.png`, loading: true },
        { id: 28, src: `/images-compressed/July2025_PartyHats.jpg`, loading: true },
        { id: 29, src: `/images-compressed/August2025_Proposal.jpg`, loading: true },
      ],

      // Photos shown on screen with position and rotation
      displayedPhotos: [],
      draggingId: null,
      activePointer: null,
      focusedId : null,
      focusedPhotoOriginalStyle: null,
      lightboxActive: false,
      isZoomed: false,
      isMounted: false,
      remainingHeight: '100vh'
    };
  },
  mounted() {
    this.animatePhotos(); // Begin photo appearance
    window.addEventListener('pointermove', this.onPointerMove, { passive: false });
    window.addEventListener('pointerup', this.endPointer);
    window.addEventListener('pointercancel', this.endPointer);

    this.isMounted = true;
    this.calculateHeight();
    window.addEventListener('resize', this.handleResize);
  },
  created(){
    this.initPhotos();
  },
  beforeDestroy() {
 window.removeEventListener('pointermove', this.onPointerMove);
    window.removeEventListener('pointerup', this.endPointer);
    window.removeEventListener('pointercancel', this.endPointer);
  },
  computed:{
    getDisplayedPhotos(){
      return this.displayedPhotos;
    },
  },
  watch:{
  },
  methods: {
    getWebsiteHeaderHeight(){
      const headerElement = document.querySelector(".website-header");
      if (headerElement) {
        const headerHeight = headerElement.offsetHeight;
        return headerHeight;
      }

      return 50; // default it;
    },
    calculateHeight() {
      // debugger
      // const headerElement = document.querySelector(".website-header");
      // if (headerElement) {
        // const headerHeight = headerElement.offsetHeight;
        this.remainingHeight = `${window.innerHeight - this.getWebsiteHeaderHeight()}px`;
      // }
    },
    handleResize(){
      this.calculateHeight();
      this.reshufflePhotos();
    },
    openLightbox() {
      this.lightboxActive = true;
    },
    closeLightbox(){
      this.lightboxActive = false;
      this.isZoomed = false;
    },
    toggleZoom() {
      this.isZoomed = !this.isZoomed;
    },
    focusOnPhoto(imgId){
      console.log(imgId)
      if(this.focusedId == imgId)
        this.openLightbox();

      this.focusedId = imgId;
      let clickedPhoto = this.getPhotoById(this.focusedId)
  

      const index = this.displayedPhotos.findIndex((p) => p.id === this.focusedId);
      if (index === -1) return;

      // Once we're done focusing on this photo, 
      // we want to return it to its original position and rotation,
      // so save its styling before updating it
      this.focusedPhotoOriginalStyle = {
        x: clickedPhoto.x,
        y: clickedPhoto.y,
        rotate: clickedPhoto.rotate,
        // zIndex was already set in startDrag right before it was brought to the top
      }

      // Update the style of the focused photo
      this.$set(this.displayedPhotos, index, {
        ...clickedPhoto,
        x: 0,
        y: 0,
        rotate: 0, // Optional: flatten rotation while dragging
        zIndex: clickedPhoto.zIndex
      });

      console.log("focus, focus on me")
    },
    preventRightClick(){
      console.log("respectfully, please don't creep.")
    },
    // Animate each photo with staggered timing and random position
    animatePhotos() {
      if (this.displayedPhotos.length > 0) return;

      this.displayedPhotos = []

      // let delay = 0;

      const centerPhotoId = 29; // whichever you want
      this.allPhotos.forEach(photo => {
        const isCenter = photo.id === centerPhotoId;
        this.displayedPhotos.push({
          ...photo,
          x: isCenter ? 0 : this.getCenteredOffsetX(),
          y: isCenter ? 0 : this.getCenteredOffsetY(),
          rotate: isCenter ? 0 : this.getRandomRotation(),
        });
      });
    },

    // Randomly reshuffle photo positions (not used directly but useful)
    reshufflePhotos() {
      this.displayedPhotos = this.displayedPhotos.map((photo) => ({
        ...photo,
        x: this.getCenteredOffsetX(),
        y: this.getCenteredOffsetY(),
        rotate: this.getRandomRotation(),
      }));
    },
    // Return a more spread-out horizontal offset
    getCenteredOffsetX() {
      let photoPileWidthSpread = 50; // how wide you want the photos to be displayed
      let windowCenterX = window.innerWidth / 2;
      
      let offsetCenter = windowCenterX - photoPileWidthSpread;
      let xCap = 500; 

      const maxX = offsetCenter/2  // max allowed X
      const minX = - Math.min(offsetCenter, xCap);

      // Generate a random integer between minX and maxX (inclusive of minX, exclusive of maxX)
      const randomX = Math.floor(Math.random() * (maxX - minX)) + minX;

      return randomX;
      // return Math.floor(Math.random() * (2 * maxX) - maxX); // [-maxX, maxX)
    },

    // Return a more spread-out vertical offset
    getCenteredOffsetY() {
      let photoPileHeightSpread = window.innerWidth <= 1024 ? 200 : 100; // how high/low you want the photos to be displayed
      let offsetCenter = window.innerHeight / 2 + this.getWebsiteHeaderHeight() - photoPileHeightSpread;
      let yCap = 500;
      const maxY = Math.min(offsetCenter, yCap);
      return Math.floor(Math.random() * (2 * maxY) - maxY);
    },

    // Random rotation from -25 to 25 degrees
    getRandomRotation() {
      return Math.floor(Math.random() * 50 - 25);
    },
    bringToFront (clickedId) {
      const N = this.displayedPhotos.length;
      const clicked = this.displayedPhotos.find(p => p.id === clickedId);
      const oldZ = clicked.zIndex; // remember where it was

      // put the clicked photo on top
      clicked.zIndex = N;

      // pull everything that was above it down by one step
      this.displayedPhotos.forEach(p => {
        if (p.id !== clickedId && p.zIndex > oldZ) {
          p.zIndex -= 1;
        
        }
      });
    },
    // Compute the style used to position each photo
    getPhotoStyle(currentPhoto, index) {
      const isFocused = this.focusedId == currentPhoto.id;
      const isDraggingCurrentPhoto = this.draggingId === currentPhoto.id;

      return {
        // (-50%, -50%) simulates center origin of img, not top left origin
        transform: `translate(-50%, -50%) translate(${currentPhoto.x}px, ${currentPhoto.y}px) rotate(${currentPhoto.rotate}deg)`,
        zIndex: currentPhoto.zIndex, // bring to top if dragging
        cursor: isDraggingCurrentPhoto ? 'grabbing' : (isFocused ? 'zoom-in' : 'grab'),
      };
    },
    // Called on pointerdown (mouse or touch)
    startPointer(event, photoId) {
      const idx = this.getPhotoIndexFromId(photoId);
      if (idx === -1) return;
      const photo = this.displayedPhotos[idx];

      // start drag state
      this.draggingId = photoId;
      this.activePointer = {
        pointerId: event.pointerId,
        photoId,
        el: event.currentTarget,
        startX: event.clientX,
        startY: event.clientY,
        offsetX: photo.x,
        offsetY: photo.y,
        rotate: photo.rotate,
      };

      // bring to front
      this.bringToFront(photoId);

      // capture pointer so we continue to get events outside the element
      try { event.currentTarget.setPointerCapture(event.pointerId); } catch (e) { /* ignore */ }

      // disable transition while dragging (so immediate follow)
      this.activePointer.el.classList.remove('animate');
    },
    // pointermove handler — updates element transform directly (very fast)
    onPointerMove(event) {
      if (!this.activePointer) return;
      if (event.pointerId !== this.activePointer.pointerId) return;

      // stop page scroll while dragging
      event.preventDefault();

      const dx = event.clientX - this.activePointer.startX;
      const dy = event.clientY - this.activePointer.startY;

      const newX = this.activePointer.offsetX + dx;
      const newY = this.activePointer.offsetY + dy;

      // write directly to DOM for best perf
      const el = this.activePointer.el;
      el.style.transform = `translate(-50%, -50%) translate(${newX}px, ${newY}px) rotate(${this.activePointer.rotate}deg)`;
    },

    // pointerup/pointercancel handler — write back final position to Vue state
    endPointer(event) {
      if (!this.activePointer) return;
      // If pointerId present, ensure it's the same pointer (some browsers call up with no id)
      if (typeof event.pointerId !== 'undefined' && event.pointerId !== this.activePointer.pointerId) {
        return;
      }

      // compute final coords (fall back to zero delta if missing)
      const dx = (typeof event.clientX === 'number') ? (event.clientX - this.activePointer.startX) : 0;
      const dy = (typeof event.clientY === 'number') ? (event.clientY - this.activePointer.startY) : 0;

      const finalX = this.activePointer.offsetX + dx;
      const finalY = this.activePointer.offsetY + dy;

      // release pointer capture
      try { this.activePointer.el.releasePointerCapture(this.activePointer.pointerId); } catch(e) {}

      // re-enable transitions so it can animate to its final computed style if desired
      this.activePointer.el.classList.add('animate');

      // write final x/y back to Vue data (single update)
      const idx = this.getPhotoIndexFromId(this.activePointer.photoId);

      if (idx !== -1) {
        const photo = this.displayedPhotos[idx];
        this.$set(this.displayedPhotos, idx, {
          ...photo,
          x: finalX,
          y: finalY,
        });
      }


      // If there was no change in mouse position,
      // user simply clicked the photo to see it better, 
      // not drug/moved it.
      if(dx == 0 && dy == 0)
        this.focusOnPhoto(this.activePointer.photoId)

      // remove the inline transform so Vue's computed style takes over
      // (do this after state set so the element ends up using the same transform via Vue)
      this.activePointer.el.style.transform = '';

      // clear drag state
      this.activePointer = null;
      this.draggingId = null;
    },
    startTouch(event, id) {
      if (event.touches.length !== 1) return;

      const touch = event.touches[0];
      this.startDrag({ clientX: touch.clientX, clientY: touch.clientY }, id);
    },
    onTouchMove(event) {
      if (event.touches.length !== 1) return;

      if (this.draggingId !== null) {
        event.preventDefault(); // only stop scrolling while dragging
        const touch = event.touches[0];
        this.onDrag({ clientX: touch.clientX, clientY: touch.clientY });
      }
    },
    endTouch(event) {
      // Just reuse the existing logic
      const touch = event.changedTouches[0];
      if (touch) {
        this.endDrag({ clientX: touch.clientX, clientY: touch.clientY });
      }
    },

    initPhotos(){
        // set zIndex 
      this.allPhotos.forEach(photo => {
        photo.zIndex = photo.id;
      })
    },
    getPhotoById(id){
      return this.displayedPhotos.find(p => p.id == id);
    },
    getPhotoByIndex(index){
      return this.displayedPhotos[index]
    },
    getPhotoIndexFromId(id){
      return this.displayedPhotos.findIndex(p => p.id == id)
    },
  },
};
</script>

<style scoped>
/* ========== Layout Containers ========== */
.collage-container {
  width: 100vw;
  /* height: 100vh; */
  position: relative;
  overflow: visible;
  display: flex;
  justify-content: center;
  align-items: center;
}

@media (max-width: 1024px) {
  .collage-container{
    width: 100vw;
    height: 80vh;
  }
}

.photo-group {
  position: relative;
}

/* ========== Photo Styles ========== */
.photo {
  position: absolute;
  top: 50%;
  left: 50%;
  transform-origin: center center;
  user-select: none;
  touch-action: none;      /* IMPORTANT: prevents browser scroll/gesture while dragging */
  will-change: transform;  /* hint to the browser for GPU compositing */
}

/* transition only when the element has .animate */
.photo.animate {
  /* transition: transform 0.18s cubic-bezier(.2,.9,.3,1); */
  transition: transform 0.3s ease-out;
}


.photo img {
  width: 20vw;         /* Responsive size */
  max-width: 200px;    /* Prevent over-scaling */
  height: auto;
}

/* ========== Lightbox ========== */
.lightbox {
  position: fixed;
  top: 0;
  left: 0;
  z-index: 1000;
  width: 100%;
  height: 100%;
  background: rgba(0, 0, 0, 0.8);
  display: flex;
  justify-content: center;
  align-items: center;
}

.lightbox-image {
  max-width: 80%;
  max-height: 80%;
  transition: transform 0.3s ease;
  cursor: zoom-in;
  transform: none;
}

.lightbox-image.zoomed {
  transform: scale(2);
  cursor: zoom-out;
}

/* ========== Responsive Media Queries ========== */

/* Tablets & small laptops */
/* @media (max-width: 1024px) {
  .photo img {
    width: 25vw;
    max-width: 180px;
  }
} */

/* Mobile landscape & large phones */
@media (max-width: 1024px) {
  .photo img {
    width: 30vw;
    max-width: 150px;
  }
}

/* Phones */
@media (max-width: 480px) {
  .photo img {
    width: 40vw;
    max-width: 120px;
  }

  .lightbox-image {
    max-width: 95%;
    max-height: 70%;
  }
}
</style>

