<template>
  <div>
    <h1>{{ LabelName }}</h1>
    <div :class="FormsStyle">
      <input
        :type="type"
        :id="id"
        :name="name"
        :value="modelValue"
        @input="$emit('update:modelValue', $event.target.value)"
      />
    </div>
  </div>
</template>

<script>
export default {
  name: "LabelComponent",
  props: ["LabelName", "id", "name", "type", "FormsStyle", "modelValue"],
};
</script>

<style>
.forms input {
  width: 30%;
  padding: 8px;
  border: 1px solid #582c5f;
  border-radius: 4px;
  font-size: 14px;
  margin-top: 5px;
  margin-bottom: 10px;
}

.forms2 input {
  width: 75%;
  padding: 8px;
  border: 1px solid #582c5f;
  border-radius: 4px;
  font-size: 14px;
  margin-top: 5px;
  margin-bottom: 10px;
}
</style>
