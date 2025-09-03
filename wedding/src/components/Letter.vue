<template>
  <div class="letter-container">
    <!-- <img :src="letter" class="letter-img" /> -->
    <EmbeddedRsvp class="embedded-rsvp" />
  </div>
</template>

<script>
import EmbeddedRsvp from './EmbeddedRsvp.vue';

export default {
  components: {
    EmbeddedRsvp
  },
  data() {
    return {
      letter: require(`@/assets/images/envelopeFrames/Envelope_Letter.png`)
    }
  }
}
</script>

<style scoped>
.letter-container{
    background-image: url("@/assets/images/envelopeFrames/Envelope_Letter.png");
    background-size: contain; /* scale image to fit container */
    background-repeat: no-repeat;
    /* background-position: top left; */
    display: inline-block; /* shrink-wrap width to image */
}
</style>
