<template>
  <DefaultLayout>
    <SectionComponent :SectionStyle="'section'" SectionName="Editar Aluno" />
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
            id="'nomeAluno'"
            name="'nomeAluno'"
            v-model="alunoEditado.nome"
          />

          <LabelComponent
            :FormsStyle="'forms2'"
            LabelName="CPF"
            id="'cpfAluno'"
            name="'cpfAluno'"
            v-model="alunoEditado.cpf"
          />

          <LabelComponent
            :FormsStyle="'forms2'"
            :type="'date'"
            LabelName="Data de Nascimento"
            id="'datnascAluno'"
            name="'datnascAluno'"
            v-model="alunoEditado.datnasc"
          />

          <LabelComponent
            :FormsStyle="'forms2'"
            LabelName="Responsável"
            id="'responsavel'"
            name="'responsavel'"
            v-model="alunoEditado.responsavel"
          />

          <LabelComponent
            :FormsStyle="'forms2'"
            :type="'file'"
            LabelName="Foto 3x4"
            id="'fotoAluno'"
            name="'fotoAluno'"
            v-model="alunoEditado.foto"
          />
        </div>
      </div>
      <div style="width: 100%">
        <SectionComponent
          :SectionStyle="'section2'"
          SectionName="Informação para Matrícula"
        />
        <div class="input-info">
          <h1>Série Atual</h1>
          <select
            id="serie"
            name="serie"
            class="dropdown2"
            v-model="alunoEditado.serie"
          >
            <option value="" disabled selected></option>
            <option
              v-for="item in seriesCadastradas"
              :key="item.id"
              :value="item"
            >
              {{ item.serie }}º{{ item.turma }}- {{ item.nivelEnsino }}-
              {{ item.turno }}
            </option>
          </select>

          <br />

          <button class="button2" @click="editar">Editar</button>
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
      alunoEditado: {
        nome: "",
        cpf: "",
        datnasc: "",
        responsavel: "",
        foto: "",
        serie: "",
      },

      seriesCadastradas: {},
      token: "",
    };
  },

  methods: {
    carregarInfoAluno() {
      const id = this.$route.params.id;

      fetch(`http://172.20.6.225:8080/aluno/${id}`, {
        method: "GET",
        headers: {
          Authorization: `Bearer ${this.token}`,
        },
      })
        .then((response) => response.json())
        .then((data) => {
          this.alunoEditado.nome = data.nome;
          this.alunoEditado.cpf = data.cpf;
          this.alunoEditado.datnasc = data.datnasc;
          this.alunoEditado.responsavel = data.responsavel;
          // this.alunoEditado.foto = data.foto ;
          this.alunoEditado.serie = data.serie;
        })
        .catch((error) => console.error("Erro ao carregar aluno:", error));
    },
    editar() {
      const id = this.$route.params.id;
      fetch(`http://172.20.6.225:8080/aluno/editar/${id}`, {
        method: "PUT", // HTTP method
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${this.token}`,
        },
        body: JSON.stringify(this.alunoEditado), // Convert data to JSON string
      })
        .then(async (r) => {
          if (r.ok) {
            alert("Aluno editado com sucesso!");
            this.$router.push("/listagem-alunos");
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
          this.seriesCadastradas = data;
        })

        .catch((error) => console.error("Erro ao carregar séries:", error));
    },

    carregaToken() {
      this.token = localStorage.getItem("accessToken");
    },
  },

  mounted() {
    this.carregaToken();
    this.carregarInfoAluno();
    this.carregarDropdownSeries();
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
  margin-top: 12px;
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
