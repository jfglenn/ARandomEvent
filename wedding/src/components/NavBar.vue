<template>
    <div class="nav">

            <ButtonImage v-for="link in navLinks" 
            :id="link.id" :src="link.src" 
            :isActive="activeLink == link.id" 
            :href = "link.href"
            @setActive="setActive"></ButtonImage> 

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
                { id: 'home', src: require('@/assets/images/menu_white/menu_white_jessie_home.png'), href:'#home'},
                { id: 'rsvp', src: require('@/assets/images/menu_white/menu_white_jessie_rsvp.png'), href:'#rsvp' },
                { id: 'thebigday', src: require('@/assets/images/menu_white/menu_white_ruben_thebigday.png'), href:'#thebigday' },
                { id: 'faqs', src: require('@/assets/images/menu_white/menu_white_jessie_faqs.png'), href:'#faqs' },
                { id: 'registry', src: require('@/assets/images/menu_white/menu_white_ruben_registry.png'), href:'https://www.amazon.com/wedding/share/TheSilvas2026' },
            ],
            activeLink: 'home'
        }

    },
    computed:{},
    methods:{
        setActive(page) {
            this.activeLink = page
            // optionally: this.$router.push({ name: page }) if using Vue Router
            this.$emit('scrollTo', page)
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
