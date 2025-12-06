<template>
  <aside class="sidebar">
    <div class="sidebar-elements">
      <router-link to="/menu" class="sidebar-elements">Menu</router-link>
    </div>
    <div class="sidebar-elements">
      <router-link to="/cadastro-geral" class="sidebar-elements"
        >Cadastrar Informações</router-link
      >
    </div>
  </aside>
</template>

<script>
export default {
  name: "SidebarComponent",
};
</script>

<style>
.sidebar {
  position: fixed;
  top: 77px;
  left: 0;
  height: 100%;
  width: 300px;
  background-color: #f6eaf8;
  box-shadow: 0 4px 10px rgba(0, 0.1, 0.1, 0.6);
  padding: 25px;
}

.sidebar-elements {
  color: #552858;
  margin: 10px 0;
  display: block;
  text-decoration: none;
  cursor: pointer;
  font-size: 18px;
  font-weight: 200;
}

.sidebar-elements:hover {
  opacity: 0.8;
}
</style>
