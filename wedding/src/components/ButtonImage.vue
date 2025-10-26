<template>
    <div class="btn-wrapper" v-if="!opensNewTab">
        <img v-if="isActive" class="active-link-icon" :src="mobileMenu ? activeSrcWhite : activeSrcBlack"/>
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
            activeSrcBlack: require('@/assets/images/menu_black/menu_black_ring.png'),
            activeSrcWhite: require('@/assets/images/menu_white/menu_white_ring.png'),
        }
        
    },
    computed:{
        opensNewTab(){
            return this.href.includes(".com") 
        },
        mobileMenu(){
            let screenIsMobile = window.innerWidth <= 1024;
            return screenIsMobile;
        }
    }
}
</script>
<style scoped>
.btn-wrapper {
    display: flex;
    justify-content: end;
    align-items: center;
}

/* Allow wrapping and spacing for horizontal nav bar */
@media screen and (max-width: 768px) {
    .btn-wrapper {
        justify-content: center;
        margin: 0 5px;
    }
}

.btn {
    background: none;
    border: none;
    cursor: pointer;
    display: inline-flex;
    align-items: center;
    padding: 0;
    border-bottom: 2px solid transparent;
    transition: border-color 0.3s;
}

.btn:hover {
    border-color: black;
}

.img {
    width: 90px;
    height: auto;
}

/* Shrink icon size on phones */
@media screen and (max-width: 768px) {
    .img {
        width: 60px;
    }
}

@media screen and (max-width: 500px) {
    .img {
        width: 30px;
    }
}

.active-link-icon {
    width: 40px;
    height: auto;
    margin-right: 5px;
}

/* Optional: Adjust active icon size for small screens */
@media screen and (max-width: 768px) {
    .active-link-icon {
        width: 30px;
    }
}
</style>
