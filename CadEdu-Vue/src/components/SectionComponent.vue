<template>
  <div :class="SectionStyle">
    <h1>{{ SectionName }}</h1>
  </div>
</template>

<script>
export default {
  name: "SectionComponent",
  props: ["SectionName", "SectionStyle"],
};
</script>

<style>
.section {
  font-size: 13px;
  color: #440648;
  margin-top: 5px;
  padding: 20px;
}

.section2 {
  font-size: 11.5px;
  color: #440648;
  margin-top: -15px;
  padding: 20px;
}
</style>
