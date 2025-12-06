<template>
  <button :id="id" :class="ButtonStyle" @click="action">
    {{ ButtonName }}
  </button>
</template>

<script>
export default {
  name: "SubmitButtonComponent",
  props: {
    ButtonStyle: {
      type: String,
    },
    id: {
      type: String,
    },
    ButtonName: {
      type: String,
    },
    url: {
      type: String,
    },
  },
  methods: {
    action() {
      this.$router.push(this.url);
    },
  },
};
</script>

<style>
.button1 {
  width: 16%;
  margin-top: 15px;
  background-color: #582c5f;
  color: white;
  border: none;
  padding: 9px 50px;
  border-radius: 5px;
  cursor: pointer;
  font-size: 15px;
  margin-right: 10px;
  box-shadow: 0 2px 10px rgba(0, 0.1, 0.1, 0.6);
  display: flex;
  align-items: center;
  justify-content: center;
}

.button1:hover {
  opacity: 0.9;
}

.button2 {
  width: 40%;
  margin-top: 15px;
  background-color: #582c5f;
  color: white;
  border: none;
  padding: 9px 50px;
  border-radius: 5px;
  cursor: pointer;
  font-size: 15px;
  margin-right: 10px;
  box-shadow: 0 2px 10px rgba(0, 0.1, 0.1, 0.6);
  display: flex;
  align-items: center;
  justify-content: center;
}

.button2:hover {
  opacity: 0.9;
}
</style>
