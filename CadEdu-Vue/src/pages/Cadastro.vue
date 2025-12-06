<template>
  <DefaultLayout>
    <SectionComponent
      :SectionStyle="'section'"
      SectionName="Cadastrar Informações"
    />
    <SubsectionComponent
      title="Cadastro de Turmas"
      button1="Cadastrar Série"
      button2="Cadastrar Disciplina"
      url1="/cadastro-serie"
      url2="/cadastro-disciplina"
    />
    <SubsectionComponent
      title="Cadastro de Membros"
      button1="Cadastrar Docente"
      button2="Cadastrar Aluno"
      url1="/cadastro-docente"
      url2="/cadastro-aluno"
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
