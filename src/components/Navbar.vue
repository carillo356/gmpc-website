<script setup>
</script>

<template>
  <div>
    <nav>
      <h2>Gospel Mission Presbyterian Church</h2>
      <div>
        <router-link to="/">Home</router-link>
        <router-link to="/statement">Mission and Vision</router-link>
      </div>
    </nav>

    <router-view></router-view>
  </div>
</template>

<style>

nav {
  display: flex;
  justify-content: space-between;
  padding: 1rem;
  background: #333;
  color: white;
}

nav a {
  margin-left: 1rem;
  color: white;
  text-decoration: none;
}
</style>
