<template>
  <DefaultLayout>
    <div>
      <SectionComponent
        :SectionStyle="'section'"
        SectionName="Editar Disciplina"
      />
      <div class="input-info">
        <LabelComponent
          :FormsStyle="'forms'"
          LabelName="Nome da Disciplina"
          id="'disc'"
          name="'disc'"
          v-model="disciplinaEditada.disc"
        />

        <LabelComponent
          :FormsStyle="'forms'"
          LabelName="Carga Horária"
          id="'ch'"
          name="'ch'"
          v-model="disciplinaEditada.ch"
        />

        <h1>Séries Relacionadas</h1>
        <select
          id="serie"
          name="serie"
          class="dropdown"
          v-model="disciplinaEditada.serie"
        >
          <option value="" disabled selected></option>
          <option v-for="item in options" :key="item.id" :value="item">
            {{ item.serie }}º{{ item.turma }}- {{ item.nivelEnsino }}-
            {{ item.turno }}
          </option>
        </select>

        <button class="button1" @click="editar">Editar</button>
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
      disciplinaEditada: {
        disc: "",
        ch: "",
        serie: "{}",
      },
      options: {},
      token: "",
    };
  },

  methods: {
    carregarInfoDisc() {
      const id = this.$route.params.id;

      fetch(`http://172.20.6.225:8080/disciplina/${id}`, {
        method: "GET",
        headers: {
          Authorization: `Bearer ${this.token}`,
        },
      })
        .then((response) => response.json())
        .then((data) => {
          this.disciplinaEditada.disc = data.disc;
          this.disciplinaEditada.ch = data.ch;
          this.disciplinaEditada.serie = data.serie;
        })
        .catch((error) => console.error("Erro ao carregar disciplina:", error));
    },
    editar() {
      const id = this.$route.params.id;

      fetch(`http://172.20.6.225:8080/disciplina/editar/${id}`, {
        method: "PUT", // HTTP method
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${this.token}`,
        },
        body: JSON.stringify(this.disciplinaEditada), // Convert data to JSON string
      })
        .then(async (r) => {
          if (r.ok) {
            alert("Disciplina editada com sucesso!");
            this.$router.push("/listagem-disciplinas");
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
        method: "GET",
        headers: {
          Authorization: `Bearer ${this.token}`,
        },
      })
        .then((response) => response.json())
        .then((data) => {
          console.log(data);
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
    this.carregarInfoDisc();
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
