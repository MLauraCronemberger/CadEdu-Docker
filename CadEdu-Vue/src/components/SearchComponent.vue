<template>
  <div class="search-container">
    <label class="search-label"> {{ SearchName }}</label>
    <input type="text" class="search-input" :placeholder="Placeholder" />
  </div>
</template>

<script>
export default {
  name: "SearchComponent",

  props: {
    SearchName: {
      type: String,
    },
    Placeholder: {
      type: String,
    },
  },
};
</script>

<style>
.search-container {
  margin-top: -10px;
  padding: 20px;
}

.search-label {
  display: block;
  color: #552858;
  font-size: 16px;
  margin-bottom: 10px;
}

.search-input {
  width: 60%;
  padding: 8px;
  border: 1px solid #582c5f;
  border-radius: 4px;
  font-size: 14px;
  margin-right: 10px;
}

.search-button {
  background-color: #582c5f;
  color: white;
  border: none;
  padding: 8px 20px;
  border-radius: 5px;
  cursor: pointer;
  font-size: 14px;
  box-shadow: 0 2px 10px rgba(0, 0.1, 0.1, 0.6);
}

.search-button:hover {
  opacity: 0.9;
}
</style>
