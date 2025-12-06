<template>
  <div>
    <h1>{{ DropdownName }}</h1>
    <select :id="id" :name="name" :class="DropdownStyle" required>
      <option value="" disabled selected></option>
      <option
        v-for="option in options"
        :key="option.value"
        :value="option.value"
        @input="$emit('update:option.value', $event.target.value)"
      >
        {{ option.label }}
      </option>
    </select>
  </div>
</template>

<script>
export default {
  name: "DropdownComponent",
  props: {
    DropdownName: {
      type: String,
      required: true,
    },
    id: {
      type: String,
      required: true,
    },
    name: {
      type: String,
      required: true,
    },
    options: {
      type: Array,
      default: () => [{ label: "", value: "" }],
    },
    DropdownStyle: {
      type: String,
    },
  },
};
</script>

<style>
.dropdown1 {
  width: 30%;
  padding: 8px;
  border: 1px solid #582c5f;
  border-radius: 4px;
  background-color: white;
  color: #333;
  font-size: 14px;
  outline: none;
  margin-top: 5px;
  margin-bottom: 10px;
}

.dropdown1:focus {
  border-color: #582c5f;
}

.dropdown2 {
  width: 75%;
  padding: 8px;
  border: 1px solid #582c5f;
  border-radius: 4px;
  background-color: white;
  color: #333;
  font-size: 14px;
  outline: none;
  margin-top: 5px;
  margin-bottom: 10px;
}

.dropdown2:focus {
  border-color: #582c5f;
}
</style>
