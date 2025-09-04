<template>
  <div class="envelope-container">
    <img v-if="top" id="top" :src="top" class="layer top-layer"/>
    <img v-if="background" id="background" :src="background" class="layer background-layer"/>
    <span id="overflow" class="layer letter-layer" style="height:500px;">
      <span ref="lettertest" class="letter-wrapper layer letter-layer">
        <!-- <img ref="letterBody" id="letter" class="layer letter-layer" :src="letter"/>
        <EmbeddedRsvp ref="letterRsvp"></EmbeddedRsvp> -->
        <Letter ref="letterBody" id="letter" class=""/>
      </span>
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
#overflow{
    clip-path: polygon(-1000% -1000%, 1000% -1000%, 1000% 100%, -1000% 100%);
}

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
  z-index: 2;
  pointer-events: none;
}

.bottom-layer {
  z-index: 5;
  pointer-events: none;
}

.top-layer {
  z-index: 3;
  pointer-events: none;
}

.letter-layer{
    z-index: 4;
    
    
}

.letter-wrapper{

  margin-top:90%;
  /* width:100%; */

}
</style>