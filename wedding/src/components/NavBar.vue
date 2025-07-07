<template>
    <div class="nav">

            <ButtonImage v-for="link in navLinks" :id="link.id" :src="link.src" :isActive="activeLink == link.id" @setActive="setActive"></ButtonImage> 

    </div>
</template>
<script>
import ButtonImage from './ButtonImage.vue';

export default{
    components:{
        ButtonImage
    },
    data(){
        return {
            navLinks: [
                { id: 'home', src: require('@/assets/images/menu_white/menu_white_jessie_home.png') },
                { id: 'rsvp', src: require('@/assets/images/menu_white/menu_white_jessie_rsvp.png') },
                { id: 'thebigday', src: require('@/assets/images/menu_white/menu_white_ruben_thebigday.png') },
                { id: 'faqs', src: require('@/assets/images/menu_white/menu_white_jessie_faqs.png') },
                { id: 'registry', src: require('@/assets/images/menu_white/menu_white_ruben_registry.png') },
            ],
            activeLink: 'home'
        }

    },
    computed:{},
    methods:{
        setActive(page) {
            this.activeLink = page
            // optionally: this.$router.push({ name: page }) if using Vue Router
        }
    }

}

</script>
<style scoped>
.nav{
    position:fixed;
    right: 10px;
    z-index: 50;
    margin: 10px;
}
</style>
