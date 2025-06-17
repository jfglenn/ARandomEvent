<template>
  <div class="collage-container">
    
    <!-- Animated group of photos using transition-group -->
    <transition-group name="photo" tag="div" class="photo-group">
      <!-- Render each photo with position and drag handlers -->
      <div
        v-for="(photo, index) in getDisplayedPhotos"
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
      dragEnd: { x: 0, y: 0},
      offsetsStart: { x: 0, y: 0 },
      focusedId : null,
      focusedPhotoOriginalStyle: null,
      photosInitDone: false
    };
  },
  mounted() {
    this.animatePhotos(); // Begin photo appearance
    window.addEventListener("mousemove", this.onDrag);
    window.addEventListener("mouseup", this.endDrag);
  },
  created(){
    // this.initPhotos();
  },
  beforeDestroy() {
    window.removeEventListener("mousemove", this.onDrag);
    window.removeEventListener("mouseup", this.endDrag);
  },
  computed:{
    getDisplayedPhotos(){
      return this.displayedPhotos;
    }
  },
  watch:{
    // photosInitDone(newVal, oldVal){
    //   if(newVal == true)
    //     this.animatePhotos();
    // }
  },
  methods: {
    focusOnPhoto(imgId){
      if(this.focusedPhotoOriginalStyle)
      {
        let previousFocusedPhoto = this.displayedPhotos.find(p => p.id == this.focusedId);
        const indexOfPreviouslyFocusedPhoto = this.displayedPhotos.findIndex((p) => p.id === this.focusedId);
        if (indexOfPreviouslyFocusedPhoto === -1) return;
// debugger;
        // Update the style of the focused photo
        this.$set(this.displayedPhotos, indexOfPreviouslyFocusedPhoto, {
          ...previousFocusedPhoto,
          x: this.focusedPhotoOriginalStyle.x,
          y: this.focusedPhotoOriginalStyle.y,
          rotate: this.focusedPhotoOriginalStyle.rotate, // Optional: flatten rotation while dragging
          zIndex: this.focusedPhotoOriginalStyle.zIndex
        });


        
      }
      this.focusedId = imgId;
      let clickedPhoto = this.displayedPhotos.find(p => p.id == this.focusedId);
      const isDraggingCurrentPhoto = this.draggingId === clickedPhoto.id;
      

      const index = this.displayedPhotos.findIndex((p) => p.id === this.focusedId);
      if (index === -1) return;
// debugger;
      // Once we're done focusing on this photo, 
      // we want to return it to its original position and rotation,
      // so save them in variable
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
      // if(!this.photosInitDone)
      //   return

      if (this.displayedPhotos.length > 0) return;

      this.displayedPhotos = []

      let delay = 0;
      this.allPhotos.forEach((photo) => {   
        // debugger;
        this.$refs 
        setTimeout(() => {
          // debugger;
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
      let photoPileWidthSpread = 50; // how wide you want the photos to be displayed
      let offsetCenter = window.innerWidth / 2 - photoPileWidthSpread;
      let xCap = 500; 
      const maxX = Math.min(offsetCenter, xCap); // prevent maxX from exceeding 300
      return Math.floor(Math.random() * (2 * maxX) - maxX); // [-maxX, maxX)
    },

    // Return a more spread-out vertical offset
    getCenteredOffsetY() {
      let photoPileHeightSpread = 100; // how high/low you want the photos to be displayed
      let offsetCenter = window.innerHeight / 2 - photoPileHeightSpread;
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

    // Begin dragging a photo
    startDrag(event, id) {
      // 1. We have the photo id, but not the index.
      // Technically, index is only id - 1 because of how I set it up,
      // but we're going to be a good programmer and not depend on that always being right.
      const photoIndex = this.displayedPhotos.findIndex((p) => p.id === id);
      if (photoIndex === -1) return;

      const photo = this.displayedPhotos[photoIndex];

      // If photo hasn't been positioned yet, abort
      if (typeof photo.x !== 'number' || typeof photo.y !== 'number') return;

      // 2. Init dragging data
      this.draggingId = id;
      this.dragStart = { x: event.clientX, y: event.clientY };
      this.offsetsStart = { x: photo.x, y: photo.y };
      this.focusedPhotoOriginalStyle.zIndex = photo.zIndex;

      // 3. Bring the clicked/dragged photo to the top of the pile
      this.bringToFront(this.draggingId);

      // 4. Set the x and y display data to current photo position
      this.$set(this.displayedPhotos, photoIndex, {
        ...photo,
        x: photo.x,
        y: photo.y,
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
      this.dragEnd.x = event.clientX;
      this.dragEnd.y = event.clientY;
      let photoIdToFocusOn = this.draggingId;

      this.draggingId = null;
      // debugger;
      
      let xDelta = this.dragEnd.x - this.dragStart.x;
      let yDelta = this.dragEnd.y - this.dragStart.y;

      // If there was no change in mouse position,
      // user simply clicked the photo to see it better, 
      // not drug it to move it.
      if(xDelta == 0 || yDelta == 0)
        this.focusOnPhoto(photoIdToFocusOn)
    },
    // initPhotos(){
    //   let loadedCount = 0;

    //     // set zIndex 
    //   this.allPhotos.forEach(photo => {
    //     photo.zIndex = photo.id;

    //     // Load image to get dimensions
    //     const img = new Image()
    //     img.src = photo.src;  
    //     img.onload = () => {
    //       // debugger;
    //       photo.width = img.width;
    //       photo.height = img.height;

    //       loadedCount++;

    //       if (loadedCount === this.allPhotos.length) {
    //         this.photosInitDone = true; // ✅ set your flag here
    //       }
    //     };
    //   })
    // }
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
  width: 200px;
  height: auto;
  /*border: 2px solid #ddd;*/
  /*box-shadow: 4px 4px 14px rgba(0, 0, 0, 0.15);
  /*border-radius: 8px;*/
 /* background: white;
  pointer-events: none; /* Ensure drag happens only on outer div */
  
}
</style>
