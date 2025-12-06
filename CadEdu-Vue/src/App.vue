<template>
  <div>
    <router-view></router-view>
  </div>
</template>

<script>
import SidebarComponent from "./components/SidebarComponent.vue";
import TopHeaderComponent from "./components/TopHeaderComponent.vue";

export default {
  components: {
    TopHeaderComponent,
    SidebarComponent,
  },
};
</script>
