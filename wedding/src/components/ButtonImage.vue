<template>
    <div class="btn-wrapper">
        <img v-if="isActive" class="active-link-icon" :src="activeSrc"/>
        <button type="button" class="btn scribble-hover" @click="$emit('setActive', $el.id)">
            <img class="img" :src="src"/>
        </button>

    </div>
</template>
<script>
export default {
    props: ["src", "isActive"],
    data(){
        return{
            activeSrc: require('@/assets/images/menu_white/menu_white_ring.png')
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