<template>
  <DefaultLayout>
    <SectionComponent :SectionStyle="'section'" SectionName="Menu" />
    <SubsectionComponent
      title="Membros Cadastrados"
      button1="Alunos"
      button2="Docentes"
      url1="/listagem-alunos"
      url2="/listagem-docentes"
    />
    <SubsectionComponent
      title="Turmas Cadastradas"
      button1="Séries"
      button2="Disciplinas"
      url1="/listagem-series"
      url2="/listagem-disciplinas"
    />
  </DefaultLayout>
</template>

<script>
import TopHeaderComponent from "../components/TopHeaderComponent.vue";
import SidebarComponent from "../components/SidebarComponent.vue";
import SubsectionComponent from "../components/SubsectionComponent.vue";
import SectionComponent from "../components/SectionComponent.vue";
import DefaultLayout from "../layouts/DefaultLayout.vue";


export default {
  components: {
    TopHeaderComponent,
    SidebarComponent,
    SubsectionComponent,
    SectionComponent,
    DefaultLayout
  },
};
</script>
