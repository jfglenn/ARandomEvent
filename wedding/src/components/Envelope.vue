<template>
  <div class="envelope-container">
    <img v-if="top" id="top" :src="top" class="layer top-layer"/>
    <img v-if="background" id="background" :src="background" class="layer background-layer"/>
    <span id="overflow" class="layer letter-layer">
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
    top: 100%;
    clip-path: polygon(-1000% -1000%, 1000% -1000%, 1000% 100%, -1000% 100%);
    height:650px;
    /* background-color:blue; */
}

@media (max-width: 1210px){
  #overflow{
    height: 450px; 
  }
}

@media (max-width: 1024px) {
  #overflow{
    height:650px;
  } 
}

@media (max-width: 820px) {
  #overflow{
    height:550px;
  } 
}

@media (max-width: 540px) {
  #overflow{
    height:350px;
  } 
}

@media (max-width: 430px) {
  #overflow{
      height:230px;
  }
}

@media (max-width: 412px) {
  #overflow{
      height:200px;
  }
}

@media (max-width: 360px) {
  #overflow{
      height:150px;
  }
}

/* @media (max-width: 415px) {
  #overflow{
      height:300px;
  }
} */

.envelope-container {
  position: relative;
  /* margin-top:5%; */
  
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