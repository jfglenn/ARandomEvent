<template>
  <div class="nav">
    <ButtonImage 
      v-for="link in navLinks"
      :key="link.id"
      :id="link.id" 
      :src="mobileMenu ? link.srcWhite : link.srcBlack"
      :isActive="activeLink == link.id"
      :href="link.href"
      @setActive="setActive"
    ></ButtonImage>
  </div>
</template>

<script>
import ButtonImage from './ButtonImage.vue';

export default {
  components: {
    ButtonImage
  },
  data() {
    return {
      navLinks: [
        { id: 'home', srcBlack: require('@/assets/images/menu_black/menu_black_ruben_home.png'), srcWhite: require('@/assets/images/menu_white/menu_white_ruben_home.png'), href:'#home'},
        { id: 'rsvp', srcBlack: require('@/assets/images/menu_black/menu_black_jessie_rsvp.png'), srcWhite: require('@/assets/images/menu_white/menu_white_jessie_rsvp.png'), href:'#rsvp' },
        { id: 'faqs', srcBlack: require('@/assets/images/menu_black/menu_black_ruben_faqs.png'), srcWhite: require('@/assets/images/menu_white/menu_white_ruben_faqs.png'), href:'#faqs' },
        { id: 'registry', srcBlack: require('@/assets/images/menu_black/menu_black_ruben_registry.png'), srcWhite: require('@/assets/images/menu_white/menu_white_ruben_registry.png'), href:'https://www.amazon.com/wedding/share/TheSilvas2026' },
        // { id: 'theWeddingParty', srcBlack: require('@/assets/images/menu_black/menu_black_theWeddingParty.png'), srcWhite: require('@/assets/images/menu_white/menu_white_theWeddingParty.png'), href:'#theWeddingParty'}
      ],
      activeLink: 'home',
      observer: null
    }
  },
  computed:{
    mobileMenu(){
      let screenIsMobile = window.innerWidth <= 1024;
      return screenIsMobile;
    }
  },
  methods: {
    setActive(page) {
      this.activeLink = page
      this.$emit('scrollTo', page)
    },
    
    initIntersectionObserver() {
      const options = {
        root: null,
        rootMargin: '-20% 0px -60% 0px', // Triggers when section is 20% from top
        threshold: 0
      };

      this.observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            // Extract section id (remove 'Section' suffix)
            const sectionId = entry.target.id.replace('Section', '');
            
            // Only update if it's a valid nav link (not external links)
            const isValidLink = this.navLinks.some(link => link.id === sectionId && link.href.startsWith('#'));
            
            if (isValidLink) {
              this.activeLink = sectionId;
            }
          }
        });
      }, options);

      // Observe all sections
      this.$nextTick(() => {
        const sections = ['homeSection', 'rsvpSection', 'faqsSection'];
        sections.forEach(sectionId => {
          const section = document.getElementById(sectionId);
          if (section) {
            this.observer.observe(section);
          }
        });
      });
    }
  },
  mounted() {
    this.initIntersectionObserver();
  },
  beforeUnmount() {
    // Clean up observer
    if (this.observer) {
      this.observer.disconnect();
    }
  }
}
</script>

<style scoped>
.nav {
  position: fixed;
  right: 10px;

  z-index: 50;
  margin: 10px;
  display: flex;
  flex-direction: column;
  gap: 10px;
}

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
    /* background-color: transparent; */
    background-color: rgba(0, 0, 0, 0.6);
    position: sticky
  }
}
</style>

<!-- <template>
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
                { id: 'faqs', src: require('@/assets/images/menu_white/menu_white_jessie_faqs.png'), href:'#faqs' },
                // { id: 'thebigday', src: require('@/assets/images/menu_white/menu_white_ruben_thebigday.png'), href:'#thebigday' },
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
</style> -->
