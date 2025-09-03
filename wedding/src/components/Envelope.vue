<template>
  <div class="envelope-container">
    <img v-if="top" id="top" :src="top" class="layer top-layer"/>
    <img v-if="background" id="background" :src="background" class="layer background-layer"/>
    <span class="letter-wrapper">
        <!-- <img ref="lettertest" id="letter" class="layer letter-layer" :src="letter"/>
        <EmbeddedRsvp></EmbeddedRsvp> -->
        <Letter ref="lettertest" id="letter" class="layer letter-layer"/>
    </span>
       

    <img id="bottom" :src="bottom" class="layer bottom-layer"/>
  </div>
</template>
<script>
import EmbeddedRsvp from './EmbeddedRsvp.vue';
import Letter from './Letter.vue';
export default {
    props: {
        top: String,
        background: String,
        bottom: String,
        showLetter: Boolean,
    },
    components:{
      Letter,
      EmbeddedRsvp
    },
    data(){
        return{
            letter: require(`@/assets/images/envelopeFrames/Envelope_Letter.png`)
        }
    },
    methods:{

    },
    mounted(){
     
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
    left: 20%;
    width:60%;
    margin-top:80%
}

.letter-wrapper{
  /* padding-top: 50%; */
  overflow: hidden;
}
</style>