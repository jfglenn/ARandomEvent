<template>
  <div class="envelope-container">
    <img v-if="top" id="top" :src="top" class="layer top-layer"/>
    <img v-if="background" id="background" :src="background" class="layer background-layer"/>
    <span class="letterWrapper">
        <img ref="lettertest" id="letter" class="layer letter-layer" :src="letter"/>
    </span>
       

    <img id="bottom" :src="bottom" class="layer bottom-layer"/>
  </div>
</template>
<script>
import { api } from '@/api.js'
import { mapState, mapGetters, mapActions, mapMutations } from 'vuex';
export default {
    props: {
        top: String,
        background: String,
        bottom: String,
        showLetter: Boolean,
    },
    data(){
        return{
            letter: require(`@/assets/images/envelopeFrames/Envelope_Letter.jpg`)
        }
    }
    
}
</script>
<style scoped>
.envelope-container {
  position: relative;
  margin-top:5%;
}

/* Base layer styling */
.layer {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;     /* makes them scale with container */
  /* height: 100%; */
  object-fit: cover; /* or 'contain' depending on what you want */
}

/* Z-index order */
.background-layer {
  z-index: 1;
}

.bottom-layer {
  z-index: 4;
}

.top-layer {
  z-index: 2;
}

.letter-layer{
    z-index: 3;
    left: 25%;
    width:50%;
}
</style>