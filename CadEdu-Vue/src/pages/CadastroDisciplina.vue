<template>
  <DefaultLayout>
    <div>
      <SectionComponent
        :SectionStyle="'section'"
        SectionName="Cadastrar Disciplina"
      />
      <div class="input-info">
        <LabelComponent
          :FormsStyle="'forms'"
          LabelName="Nome da Disciplina"
          id="'disc'"
          name="'disc'"
          v-model="disciplinaCadastrada.disc"
        />

        <LabelComponent
          :FormsStyle="'forms'"
          LabelName="Carga Horária"
          id="'ch'"
          name="'ch'"
          v-model="disciplinaCadastrada.ch"
        />

        <h1>Séries Relacionadas</h1>
        <select
          id="serie"
          name="serie"
          class="dropdown"
          v-model="disciplinaCadastrada.serie"
        >
          <option value="" disabled selected></option>
          <option v-for="item in options" :key="item.id" :value="item">
            {{ item.serie }}º{{ item.turma }}- {{ item.nivelEnsino }}-
            {{ item.turno }}
          </option>
        </select>

        <button class="button1" @click="cadastrar">Cadastrar</button>
      </div>
    </div>
  </DefaultLayout>
</template>

<script>
import DropdownComponent from "../components/DropdownComponent.vue";
import LabelComponent from "../components/LabelComponent.vue";
import SectionComponent from "../components/SectionComponent.vue";
import DefaultLayout from "../layouts/DefaultLayout.vue";

export default {
  name: "CadastroDisciplina",

  data() {
    return {
      disciplinaCadastrada: {
        disc: "",
        ch: "",
        serie: "{}",
      },
      options: {},
      token: "",
    };
  },

  methods: {
    cadastrar() {
      console.log(this.disciplinaCadastrada);

      fetch("http://172.20.6.225:8080/disciplina/cadastrar", {
        method: "POST", // HTTP method
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${this.token}`,
        },
        body: JSON.stringify(this.disciplinaCadastrada), // Convert data to JSON string
      })
        .then(async (r) => {
          if (r.ok) {
            alert("Disciplina cadastrada com sucesso!");
            this.disciplinaCadastrada.disc = "";
            this.disciplinaCadastrada.ch = "";
            this.disciplinaCadastrada.serie = "";
          } else {
            const errorData = await r.json();
            errorData.errors.forEach((element) => {
              throw new Error(element.defaultMessage);
            });
          }
        })
        .catch((error) => {
          alert(error.message);
        });
    },

    carregarDropdownSeries() {
      fetch("http://172.20.6.225:8080/serie/cadastradas", {
        method: "GET", // HTTP method
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${this.token}`,
        },
      })
        .then((response) => response.json())
        .then((data) => {
          this.options = data;
        })

        .catch((error) => console.error("Erro ao carregar séries:", error));
    },

    carregaToken() {
      this.token = localStorage.getItem("accessToken");
    },
  },

  mounted() {
    this.carregaToken();
    this.carregarDropdownSeries();
  },

  components: {
    LabelComponent,
    SectionComponent,
    DropdownComponent,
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
