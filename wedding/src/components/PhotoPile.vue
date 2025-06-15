<template>
  <div class="collage-container">
    <!-- Animated group of photos using transition-group -->
    <transition-group name="photo" tag="div" class="photo-group">
      <!-- Render each photo with position and drag handlers -->
      <div
        v-for="(photo, index) in displayedPhotos"
        :key="photo.id"
        class="photo"
        :style="getPhotoStyle(photo, index)"
        @mousedown.prevent="startDrag($event, photo.id)"
      >
        <img :src="photo.src" @contextmenu.prevent="preventRightClick"/>
      </div>
    </transition-group>
  </div>
</template>

<script>
export default {
  name: "PhotoCollageIntro",
  data() {
    return {
      // All available photos
      allPhotos: [
        // { id: 1, src: require('@/assets/images/December2023_JessieGraduation.jpg') },
        { id: 2, src: require('@/assets/images/May2024_BikingDay.jpg') },
        // { id: 3, src: require('@/assets/images/December2022_Christmas.jpg') },
        { id: 4, src: require('@/assets/images/April2023_ThirdAnniversaryZooSelfie.jpg') },
        // { id: 5, src: require('@/assets/images/September2021_BeaversBend.jpg') },
        // { id: 6, src: require('@/assets/images/October2022_PumpkinCarving.jpg') },
        // { id: 7, src: require('@/assets/images/June2024_TaylorAndJohnEngagementParty.jpg') },
        { id: 8, src: require('@/assets/images/December2021_ZachAndAbbyWeddingGettingReady.jpg') },
        { id: 9, src: require('@/assets/images/March2025_LightboxHorsePhotoshoot.jpg') },
        { id: 10, src: require('@/assets/images/April2022_SecondAnniversaryKayak.jpg') },
        { id: 11, src: require('@/assets/images/January2025_SWM.jpg') },
        { id: 12, src: require('@/assets/images/May2023_RubenGraduation.jpg') },
        { id: 13, src: require('@/assets/images/August2022_CarSelfie.jpg') },
        { id: 14, src: require('@/assets/images/August2022_PadreIsland.jpg') },
        { id: 15, src: require('@/assets/images/March2021_PiadaDate.jpg') },
        { id: 16, src: require('@/assets/images/December2024_Tannenbomb.jpg') },
        { id: 17, src: require('@/assets/images/transparent_December2024_Christmas.png') },
        { id: 18, src: require('@/assets/images/transparent_October2021_MirrorSelfie.png') },
        { id: 19, src: require('@/assets/images/transparent_letter2.png') },
        { id: 20, src: require('@/assets/images/transparent_chaosWalking.png') },
        { id: 21, src: require('@/assets/images/transparent_June2021_SwimDay.png') },
        { id: 22, src: require('@/assets/images/transparent_November2024_TurkeyHillBlurry.png') },
        { id: 23, src: require('@/assets/images/transparent_piadaReceipt.png') },
        { id: 24, src: require('@/assets/images/transparent_letter1.png') },
        { id: 25, src: require('@/assets/images/transparent_November2024_TulsaFarmersMarket.png') },
        { id: 26, src: require('@/assets/images/transparent_November2024_TurkeyHill.png') },
        { id: 27, src: require('@/assets/images/transparent_bobaReceipt.png') },
        { id: 28, src: require('@/assets/images/transparent_azalea.png') },
        { id: 29, src: require('@/assets/images/transparent_bracelet.png') },
        { id: 30, src: require('@/assets/images/transparent_LemanceWedding.png') },
        { id: 31, src: require('@/assets/images/transparent_August2022_PadreIslandRubenBeachPolaroid.png') },
        { id: 32, src: require('@/assets/images/transparent_August2022_PadreIslandRubenAndJessieBeachPolaroid.png') }
      ],

      // Photos shown on screen with position and rotation
      displayedPhotos: [],
      draggingId: null,
      dragStart: { x: 0, y: 0 },
      offsetsStart: { x: 0, y: 0 },
      mouseDragStart: { x: 0, y: 0},
      mouseDragEnd: { x: 0, y: 0},
      focusedId : null,
      focusedPhotoOriginalStyle: null
    };
  },
  mounted() {
    this.animatePhotos(); // Begin photo appearance
    window.addEventListener("mousemove", this.onDrag);
    window.addEventListener("mouseup", this.endDrag);
  },
  created(){
    this.allPhotos.forEach(photo => {
      photo.zIndex = photo.id;
    })

  },
  beforeDestroy() {
    window.removeEventListener("mousemove", this.onDrag);
    window.removeEventListener("mouseup", this.endDrag);
  },
  methods: {
    focusOnPhoto(imgId){
      this.focusedId = imgId;
      const isDraggingCurrentPhoto = this.draggingId === currentPhoto.id;
      let currentPhoto = this.displayedPhotos.find(p => p.id == this.focusedId);

      const index = this.displayedPhotos.findIndex((p) => p.id === this.focusedId);
      if (index === -1) return;


      this.focusedPhotoOriginalStyle = {
        transform: `translate(-50%, -50%) translate(${currentPhoto.x}px, ${currentPhoto.y}px) rotate(${currentPhoto.rotate}deg)`,
        zIndex: currentPhoto.zIndex, // bring to top if dragging
        cursor: isDraggingCurrentPhoto ? 'grabbing' : 'grab',
      }

      this.$set(this.displayedPhotos, index, {
        ...currentPhoto,
        x: window.innerWidth / 2,
        y: window.innerHeight / 2,
        rotate: 0, // Optional: flatten rotation while dragging
        zIndex: currentPhoto.zIndex
      });

      console.log("focus, focus on me")
    },
    preventRightClick(){
      console.log("f off")
    },
    // Animate each photo with staggered timing and random position
    animatePhotos() {
      if (this.displayedPhotos.length > 0) return;

      let delay = 0;
      this.allPhotos.forEach((photo) => {
        setTimeout(() => {
          this.displayedPhotos.push({
            ...photo,
            x: this.getCenteredOffsetX(),
            y: this.getCenteredOffsetY(),
            rotate: this.getRandomRotation(),
          });
        }, delay);
        delay += 100;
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
      let offsetCenter = window.innerWidth / 2 - 50;
      let xCap = 500; 
      const maxX = Math.min(offsetCenter, xCap); // prevent maxX from exceeding 300
      return Math.floor(Math.random() * (2 * maxX) - maxX); // [-maxX, maxX)
    },

    // Return a more spread-out vertical offset
    getCenteredOffsetY() {
      let offsetCenter = window.innerHeight / 2 - 100;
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
      const isDraggingCurrentPhoto = this.draggingId === currentPhoto.id;
      const isFocused = this.focusedId == currentPhoto.id;

      return {
        transform: `translate(-50%, -50%) translate(${currentPhoto.x}px, ${currentPhoto.y}px) rotate(${currentPhoto.rotate}deg)`,
        zIndex: currentPhoto.zIndex, // bring to top if dragging
        cursor: isDraggingCurrentPhoto ? 'grabbing' : 'grab',
      };
    },

    // Begin dragging a photo
    startDrag(event, id) {
      const photoIndex = this.displayedPhotos.findIndex((p) => p.id === id);
      if (photoIndex === -1) return;

      const photo = this.displayedPhotos[photoIndex];

      // If photo hasn't been positioned yet, abort
      if (typeof photo.x !== 'number' || typeof photo.y !== 'number') return;

      this.mouseDragStart.x = event.clientX;
      this.mouseDragStart.y = event.clientY;

      this.draggingId = id;
      this.dragStart = { x: event.clientX, y: event.clientY };
      this.offsetsStart = { x: photo.x, y: photo.y };

      this.bringToFront(this.draggingId);

      // Bring dragged photo to front
      this.$set(this.displayedPhotos, photoIndex, {
        ...photo,
        x: photo.x,
        y: photo.y,
        // rotate: 0, // Optional: flatten rotation while dragging
      });
    },
    // Handle drag movement
    onDrag(event) {
      if (this.draggingId == null) return;

      requestAnimationFrame(() => {
        const dx = event.clientX - this.dragStart.x;
        const dy = event.clientY - this.dragStart.y;

        const index = this.displayedPhotos.findIndex((p) => p.id === this.draggingId);
        if (index === -1) return;

        const photo = this.displayedPhotos[index];
        this.$set(this.displayedPhotos, index, {
          ...photo,
          x: this.offsetsStart.x + dx,
          y: this.offsetsStart.y + dy,
        });
      });
    },


    // End dragging
    endDrag(event) {
      this.mouseDragEnd.x = event.clientX;
      this.mouseDragEnd.y = event.clientY;
      let photoIdToFocusOn = this.draggingId;

      this.draggingId = null;
      // debugger;
      
      let xDelta = this.mouseDragEnd.x - this.mouseDragStart.x;
      let yDelta = this.mouseDragEnd.y - this.mouseDragStart.y;
      if(xDelta == 0 || yDelta == 0)
        this.focusOnPhoto(photoIdToFocusOn)
    },
  },
};
</script>

<style scoped>
/* Container fills screen and centers content */
.collage-container {
  width: 100vw;
  height: 100vh;
  overflow: visible;
  position: relative;
  display: flex;
  justify-content: center;
  align-items: center;
  background-image: url("@/assets/images/Background_green_paper.jpg");
}

/* Relative container for transition-group */
.photo-group {
  position: relative;
}

/* Absolute positioning of each photo */
.photo {
  position: absolute;
  top: 50%;
  left: 50%;
  transform-origin: center center;
  transition: transform 0.3s ease-out;
}

/* Photo image styles */
.photo img {
  width: 250px;
  height: auto;
  /*border: 2px solid #ddd;*/
  /*box-shadow: 4px 4px 14px rgba(0, 0, 0, 0.15);
  /*border-radius: 8px;*/
 /* background: white;
  pointer-events: none; /* Ensure drag happens only on outer div */
  
}
</style>
