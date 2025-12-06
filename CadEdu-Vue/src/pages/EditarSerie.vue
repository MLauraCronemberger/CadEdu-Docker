<template>
  <DefaultLayout>
    <SectionComponent :SectionStyle="'section'" SectionName="Editar Série" />
    <div class="input-info">
      <LabelComponent
        :FormsStyle="'forms'"
        LabelName="Série"
        id="'serie'"
        name="'serie'"
        v-model="serieEditada.serie"
      />

      <h1>Nível de Ensino</h1>
      <select
        id="nivel_ensino"
        name="nivel_ensino"
        class="dropdown"
        v-model="serieEditada.nivelEnsino"
      >
        <option value="" disabled selected></option>
        <option value="Ensino Infantil">Ensino Infantil</option>
        <option value="Ensino Fundamental I">Ensino Fundamental I</option>
        <option value="Ensino Fundamental II">Ensino Fundamental II</option>
        <option value="Ensino Médio">Ensino Médio</option>
      </select>

      <LabelComponent
        :FormsStyle="'forms'"
        LabelName="Turma"
        id="'turma'"
        name="'turma'"
        v-model="serieEditada.turma"
      />

      <h1>Turno</h1>
      <select
        id="turno"
        name="turno"
        class="dropdown"
        v-model="serieEditada.turno"
      >
        <option value="" disabled selected></option>
        <option value="Matutino">Matutino</option>
        <option value="Vespertino">Vespertino</option>
        <option value="Noturno">Noturno</option>
      </select>

      <button class="button1" @click="editar">Editar</button>
    </div>
  </DefaultLayout>
</template>

<script>
import LabelComponent from "../components/LabelComponent.vue";
import SectionComponent from "../components/SectionComponent.vue";
import DefaultLayout from "../layouts/DefaultLayout.vue";

export default {
  name: "CadastroSerie",

  data() {
    return {
      serieEditada: {
        serie: "",
        nivelEnsino: "",
        turma: "",
        turno: "",
      },
      token: "",
    };
  },
  methods: {
    carregarInfoSerie() {
      const id = this.$route.params.id;

      fetch(`http://172.20.6.225:8080/serie/${id}`, {
        method: "GET",
        headers: {
          Authorization: `Bearer ${this.token}`,
        },
      })
        .then((response) => response.json())
        .then((data) => {
          this.serieEditada.serie = data.serie;
          this.serieEditada.nivelEnsino = data.nivelEnsino;
          this.serieEditada.turma = data.turma;
          this.serieEditada.turno = data.turno;
        })

        .catch((error) => console.error("Erro ao carregar séries:", error));
    },
    editar() {
      console.log(this.serieEditada);
      const id = this.$route.params.id;

      fetch(`http://172.20.6.225:8080/serie/editar/${id}`, {
        method: "PUT", // HTTP method
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${this.token}`,
        },
        body: JSON.stringify(this.serieEditada), // Convert data to JSON string
      })
        .then(async (r) => {
          if (r.ok) {
            alert("Série editada com sucesso!");
            this.$router.push("/listagem-series");
          }
        })
        .catch((error) => {
          alert(error.message);
        });
    },

    carregaToken() {
      this.token = localStorage.getItem("accessToken");
    },
  },

  mounted() {
    this.carregaToken();
    this.carregarInfoSerie();
  },

  components: {
    LabelComponent,
    SectionComponent,
    DefaultLayout,
  },
};
</script>

<style>
.input-info {
  color: #440648;
  font-size: 8px;
  font-weight: 200;
  margin-top: -5px;
  margin-bottom: 10px;
  padding: 20px;
  display: block;
}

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

.dropdown {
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

.dropdown:focus {
  border-color: #582c5f;
}
</style>
