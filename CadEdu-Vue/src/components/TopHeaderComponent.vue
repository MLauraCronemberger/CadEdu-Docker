<template>
  <header class="top-header">
    <div class="CadEdu">
      <h1>CadEdu</h1>
    </div>
    <div class="logout">
      <h1 @click="sair">Sair</h1>
    </div>
  </header>
</template>

<script>
export default {
  name: "TopHeaderComponent",

  methods: {
    sair() {
      localStorage.removeItem("accessToken");
      this.$router.push("/");
    },
  },
};
</script>

<style>
@import url("https://fonts.googleapis.com/css2?family=Poppins:wght@400;700&display=swap");

* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
  font-family: "Poppins", sans-serif;
}

.top-header {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  display: flex;
  justify-content: space-between; /* Garante que o CadEdu e o Sai estejam nas extremidades */
  align-items: center;
  height: 77px;
  padding: 0 20px;
  background-color: #552858;
  box-shadow: 0 4px 8px rgba(0, 0.1, 0.1, 0.6);
}

.CadEdu {
  color: white;
  font-size: 15px;
}

.logout h1 {
  color: white;
  font-size: 15px;
  cursor: pointer; /* Para indicar que é interativo */
}
</style>
