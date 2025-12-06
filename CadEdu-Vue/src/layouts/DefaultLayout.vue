<template>
    <main>
      <TopHeaderComponent />
  
      <div class="body">
        <slot></slot>
      </div>
  
      <SidebarComponent />
    </main>
  </template>
  
  <script>
  import SidebarComponent from "../components/SidebarComponent.vue";
  import TopHeaderComponent from "../components/TopHeaderComponent.vue";
  
  export default {
    components: {
      TopHeaderComponent,
      SidebarComponent,
    },
  };
  </script>
  
  <style>
  main {
    width: 100vw;
    height: 100vh;
  }
  .body {
    margin-left: 300px;
    margin-top: 77px;
    height: 100%;
    padding: 20px;
    background-color: #f6eaf8;
  }
  </style>