<template>
  <div class="scrapbook">
    <PhotoPile></PhotoPile>
    <p>hello</p>
  </div>
</template>
<script>
import PhotoPile from '@/components/PhotoPile.vue'
export default {
  components:{
    PhotoPile
  },
  data() {
    return {

    };
  },
}
</script>
<style scoped>


</style>

<!-- <template>
    <div class="scrapbook">
      <transition-group name="photo" tag="div">
        <img
          v-for="(photo, index) in photos"
          :key="photo.id"
          :src="photo.src"
          :style="photo.style"
          class="scrapbook-photo"
        />
      </transition-group>
    </div>
</template>
<script>
export default {
  data() {
    return {
      photos: []
    };
  },
  mounted() {
    const photoSources = [
        require('@/assets/images/claude.jpg'),
        require('@/assets/images/sunny.jpg'),
        require('@/assets/images/abstract.jpg')
        // Add more image URLs
    ];

    // Add photos with staggered delay and random transforms
    photoSources.forEach((src, i) => {
      setTimeout(() => {
        this.photos.push({
          id: i,
          src,
          style: this.randomStyle()
        });
      }, i * 300); // delay each photo for slide-in effect
    });
  },
  methods: {
    randomStyle() {
      const rotate = Math.floor(Math.random() * 60 - 30); // -30 to 30 deg
      const top = Math.floor(Math.random() * 100);
      const left = Math.floor(Math.random() * 100);
      return {
        position: 'absolute',
        top: `${top}%`,
        left: `${left}%`,
        transform: `rotate(${rotate}deg) translate(-50%, -50%)`,
        transition: 'all 0.8s ease'
      };
    }
  }
};

</script>
<style>
.scrapbook {
  position: relative;
  width: 100%;
  height: 100vh;
  overflow: hidden;
}

.scrapbook-photo {
  width: 150px;
  height: auto;
  box-shadow: 0 4px 8px rgba(0,0,0,0.2);
  border: 2px solid white;
  transition: transform 0.8s ease, opacity 0.8s ease;
  opacity: 0;
}

.photo-enter-active,
.photo-leave-active {
  transition: all 0.8s ease;
}

.photo-enter,
.photo-leave-to {
  opacity: 0;
  transform: translateY(-50px);
}

.photo-enter-to {
  opacity: 1;
  transform: translateY(0);
}

</style> -->