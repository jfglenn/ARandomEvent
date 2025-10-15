<template>
  <div>
    <div style="background-color: var(--clr-dark-beige);display:grid;grid-template-columns: 1fr 1fr;">
      <div>
      </div>
      <div>
        <img class="weddingPartyPhoto" :id="bridesmaids.cassidy.name" :src="bridesmaids.cassidy.src"/>
      </div>
      <div>
        <img class="weddingPartyPhoto" :id="bridesmaids.taylor.name" :src="bridesmaids.taylor.src"/>
      </div>
      <div>
      </div>
      <div>
      </div>
      <div>
        <img class="weddingPartyPhoto" :id="bridesmaids.kaylee.name" :src="bridesmaids.kaylee.src"/>
      </div>
      <div>
        <img class="weddingPartyPhoto" :id="bridesmaids.bella.name" :src="bridesmaids.bella.src"/>
      </div>
      <div>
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
        cassidy: {src: require('@/assets/images/bridesmaid_cassidy.png')},
        taylor: {src: require('@/assets/images/bridesmaid_taylor.png')},
        bella: {src: require('@/assets/images/bridesmaid_bella.png')},
        kaylee: {src: require('@/assets/images/bridesmaid_kaylee.png')},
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
