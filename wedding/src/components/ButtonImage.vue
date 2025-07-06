<template>
    <div class="btn-wrapper">
        <button type="button" class="btn" @click="$emit('setActive', $el.id)">
            <img class="img" :src="src"/>
        </button>
        <img v-if="isActive" class="activeLinkIcon" :src="activeSrc"/>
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
.btn{
    background: none;
    border: none;
    cursor: pointer;
}
.img{
    width: 100px;
    height: auto;
}
.activeLinkIcon{
    width: 30px;
    height:auto;
}
</style>