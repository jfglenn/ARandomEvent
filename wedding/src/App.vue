<template>
  <div id="app">
    <div class="website-header" style="color:var(--clr-light-beige); display: flex;justify-content: center; align-items: center;"><label class="website-title">The Silvas 2026</label></div>
    <router-view/>
  </div>
</template>

<style>
#app {
  /* font-family: Avenir, Helvetica, Arial, sans-serif; */
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  text-align: center;
  color: #2c3e50;
}

nav {
  padding: 30px;
}

nav a {
  font-weight: bold;
  color: #2c3e50;
}

nav a.router-link-exact-active {
  color: #42b983;
}

.website-header{
  width: 100%;
  height: 50px;
  background-color: var(--clr-bella);
  
}

.website-title{
  font-size:250%;
}
</style>
