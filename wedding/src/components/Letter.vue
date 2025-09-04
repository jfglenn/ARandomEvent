<template>
  <div class="letter-container">
    <!-- Background image -->
    <img :src="letter" style="width:70%;"/>

    <!-- Absolute overlay -->
    <div class="rsvp-wrapper">
      <!-- Your RSVP component -->
      <EmbeddedRsvp />
    </div>
  </div>
</template>

<script>

import EmbeddedRsvp from "./EmbeddedRsvp.vue";

export default {
  components: { EmbeddedRsvp },
  data() {
    return {
      letter: require(`@/assets/images/envelopeFrames/Envelope_Letter.png`)
    }
  }
};
</script>

<style scoped>
.letter-container{
  display:flex;
  flex-direction: column;
  align-items: center;
}

.rsvp-wrapper{
    position: absolute;
    margin-top: 40%;
    width: 50%;
}
</style>
