<template>
    <div class="btn-wrapper" v-if="!opensNewTab">
        <img v-if="isActive" class="active-link-icon" :src="activeSrc"/>
        <button type="button" class="btn scribble-hover" @click="$emit('setActive', $el.id)">
            <a :href="href">
                <img class="img" :src="src"/>
            </a>
            
        </button>
    </div>
    <div class="btn-wrapper" v-else>
        <button type="button" class="btn scribble-hover">
            <a :href="href" target="_blank">
                <img class="img" :src="src"/>
            </a>
        </button>
    </div>
</template>
<script>
export default {
    props: ["src", "isActive", "href"],
    data(){
        return{
            activeSrc: require('@/assets/images/menu_white/menu_white_ring.png')
        }
        
    },
    computed:{
        opensNewTab(){
            return this.href.includes(".com") 
        }
    }
}
</script>
<style scoped>
.btn-wrapper{
    display:flex;
    justify-content: end;
}

.btn{
    background: none;
    border: none;
    cursor: pointer;
    display: inline-flex;
    align-items: center;
}

.btn{
  border-bottom: 2px solid transparent;
  transition: border-color 0.3s;
}

.btn:hover {
  border-color: white;
  
}

.img{
    width: 90px;
    height: auto;
}
.active-link-icon{
    width: 40px;
    height:auto;
}
</style>