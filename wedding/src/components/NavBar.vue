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
                // { id: 'thebigday', src: require('@/assets/images/menu_white/menu_white_ruben_thebigday.png'), href:'#thebigday' },
                // { id: 'faqs', src: require('@/assets/images/menu_white/menu_white_jessie_faqs.png'), href:'#faqs' },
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
.nav {
    position: fixed;
    right: 10px;
    top: 10px;
    z-index: 50;
    margin: 10px;
    display: flex;
    flex-direction: column;
    gap: 10px;
}

/* Phones (screen width ≤ 768px): horizontal nav bar at the top */
@media (max-width: 1024px) {
    .nav {
        top: 0;
        right: 0;
        left: 0;
        bottom: auto;
        flex-direction: row;
        justify-content: space-evenly;
        align-items: center;
        margin: 0;
        padding: 10px;
        background-color: rgba(0, 0, 0, 0.6); /* optional, for contrast */
    }
}
</style>
