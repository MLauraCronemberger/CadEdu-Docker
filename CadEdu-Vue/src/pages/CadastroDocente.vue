<template>
  <DefaultLayout>
    <SectionComponent
      :SectionStyle="'section'"
      SectionName="Cadastrar Docente"
    />
    <div style="width: 100%; display: flex; justify-content: space-between">
      <div style="width: 100%">
        <SectionComponent
          :SectionStyle="'section2'"
          SectionName="Dados Pessoais"
        />
        <div class="input-info">
          <LabelComponent
            :FormsStyle="'forms2'"
            LabelName="Nome Completo"
            id="'nomeDocente'"
            name="'nomeDocente'"
            v-model="docenteCadastrado.nome"
          />

          <LabelComponent
            :FormsStyle="'forms2'"
            LabelName="CPF"
            id="'cpfDocente'"
            name="'cpfDocente'"
            v-model="docenteCadastrado.cpf"
          />

          <LabelComponent
            :FormsStyle="'forms2'"
            :type="'date'"
            LabelName="Data de Nascimento"
            id="'dnascDocente'"
            name="'dnascDocente'"
            v-model="docenteCadastrado.datnasc"
          />

          <LabelComponent
            :FormsStyle="'forms2'"
            LabelName="Telefone/Celular"
            id="'telDocente'"
            name="'telDocente'"
            v-model="docenteCadastrado.tel"
          />

          <LabelComponent
            :FormsStyle="'forms2'"
            LabelName="E-mail"
            id="'emailDocente'"
            name="'emailDocente'"
            v-model="docenteCadastrado.email"
          />
        </div>
      </div>
      <div style="width: 100%">
        <SectionComponent
          :SectionStyle="'section2'"
          SectionName="Dados Profissionais"
        />
        <div class="input-info">
          <LabelComponent
            :FormsStyle="'forms2'"
            LabelName="Cargo"
            id="'cargoDocente'"
            name="'cargoDocente'"
            v-model="docenteCadastrado.cargo"
          />

          <h1>Disciplina Relacionada</h1>
          <select
            id="disciplina"
            name="disciplina"
            class="dropdown2"
            v-model="docenteCadastrado.disciplina"
          >
            <option value="" disabled selected></option>
            <option
              v-for="item in disciplinasCadastradas"
              :key="item.id"
              :value="item"
            >
              {{ item.disc }}- {{ item.serie.serie }}º{{ item.serie.turma }}-
              {{ item.serie.nivelEnsino }}
            </option>
          </select>

          <button class="button2" @click="cadastrar">Cadastrar</button>
        </div>
      </div>
    </div>
  </DefaultLayout>
</template>

<script>
import LabelComponent from "../components/LabelComponent.vue";
import SectionComponent from "../components/SectionComponent.vue";
import DefaultLayout from "../layouts/DefaultLayout.vue";

export default {
  name: "CadastroDisciplina",

  data() {
    return {
      docenteCadastrado: {
        nome: "",
        cpf: "",
        datnasc: "",
        tel: "",
        email: "",
        cargo: "",
        disciplina: "",
      },

      disciplinasCadastradas: {},
      token: "",
    };
  },

  methods: {
    cadastrar() {
      fetch("http://172.20.6.225:8080/docente/cadastrar", {
        method: "POST", // HTTP method
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${this.token}`,
        },
        body: JSON.stringify(this.docenteCadastrado), // Convert data to JSON string
      })
        .then(async (r) => {
          if (r.ok) {
            alert("Docente cadastrado com sucesso!");
            this.docenteCadastrado.nome = "";
            this.docenteCadastrado.cpf = "";
            this.docenteCadastrado.datnasc = "";
            this.docenteCadastrado.tel = "";
            this.docenteCadastrado.email = "";
            this.docenteCadastrado.cargo = "";
            this.docenteCadastrado.disciplina = "";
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

    carregarDropdownDisciplinas() {
      fetch("http://172.20.6.225:8080/disciplina/disponiveis", {
        method: "GET",
        headers: {
          Authorization: `Bearer ${this.token}`,
        },
      })
        .then((response) => response.json())
        .then((data) => {
          this.disciplinasCadastradas = data;
          console.log(data);
        })

        .catch((error) =>
          console.error("Erro ao carregar disciplinas:", error)
        );
    },

    carregaToken() {
      this.token = localStorage.getItem("accessToken");
    },
  },

  mounted() {
    this.carregaToken();
    this.carregarDropdownDisciplinas();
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
