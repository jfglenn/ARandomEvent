<template>
  <div style="background-color: var(--clr-dark-beige); display:grid;grid-template-columns: 1fr 1fr;">
    <template v-for="bridesmaid in bridesmaids">
      <div></div>
      <div>
          <img :src="bridesmaid.src"/>
      </div>
    </template>
   

  </div>
</template>
<script>
export default {
  components: {

  },
  data() {
    return {
      bridesmaids: [
        {name: 'cassidy', src: require('@/assets/images/bridesmaids_cassidy.png')}
      ]
    }
  },
  methods: {
  }
}
</script>
<style>
</style>
