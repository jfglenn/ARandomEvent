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
      letter: `/images-compressed/envelopeFrames/Envelope_LetterLarge.png`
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
    margin-top: 45%;
    width: 50%;
}

@media (max-width: 430px) {
  .rsvp-wrapper{
      margin-top: 40%;
      /* width: 60%; */
  }
}


/* @media (max-width: 768px) {
  .rsvp-wrapper{
    width: 60%;
  }
} */

/* @media (max-width: 480px) {
  .rsvp-wrapper{
    width: 70%;
    margin-top: 35%;
  }
} */
</style>
