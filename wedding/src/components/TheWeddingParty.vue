<template>
  <div>
    <div style="background-color: var(--clr-dark-beige);display:grid;grid-template-columns: 1fr 2fr;">
        <div>
          <!-- <img class="weddingPartyPhotoTitle" :id="`${bridesmaids.cassidy.name}-title`" :src="bridesmaids.cassidy.title"/>-->
          </div>
        <div>
          <img class="weddingPartyPhoto" :id="bridesmaids.cassidy.name" :src="bridesmaids.cassidy.src"/>
        </div>
    </div>
  </div>
</template>
<script>
export default {
  components: {

  },
  data() {
    return {
      bridesmaids:{
        cassidy: {src: require('@/assets/images/bridesmaid_cassidy.png')}
      }
    }
  },
  methods: {
  }
}
</script>
<style>
.weddingPartyPhoto{
  width:100%;
  margin:2%;
}

#cassidy{
  justify-self: right;
}
</style>
