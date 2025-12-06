<template>
  <div class="subsections">
    <h1>{{ title }}</h1>
    <div class="buttons">
      <button class="button" @click="action1">{{ button1 }}</button>
      <button class="button" @click="action2">{{ button2 }}</button>
    </div>
  </div>
</template>

<script>
export default {
  props: ["title", "button1", "button2", "url1", "url2"],
  name: "SubsectionComponent",

  methods: {
    action1() {
      this.$router.push(this.url1);
    },
    action2() {
      this.$router.push(this.url2);
    },
  },
};
</script>

<style>
.subsections {
  color: #440648;
  font-size: 9px;
  font-weight: 200;
  margin-top: -20px;
  margin-bottom: 10px;
  padding: 20px;
}

.buttons {
  display: flex;
}

.button {
  margin-top: 20px;
  background-color: #582c5f;
  color: white;
  border: none;
  padding: 12px 60px;
  border-radius: 5px;
  cursor: pointer;
  font-size: 15px;
  margin-right: 10px;
  box-shadow: 0 2px 10px rgba(0, 0.1, 0.1, 0.6);
  width: 195px;
  display: flex;
  justify-content: center;
  align-items: center;
}

.button:hover {
  opacity: 0.9;
}
</style>
