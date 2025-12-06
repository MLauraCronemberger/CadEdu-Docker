<template>
  <DefaultLayout>
    <SectionComponent
      :SectionStyle="'section'"
      SectionName="Alunos Cadastrados"
      @click="carregarTabelaAlunos()"
    />
    <div class="search-container">
      <label class="search-label"> Pesquisar Aluno</label>
      <input
        type="text"
        class="search-input"
        placeholder="Digite o nome do aluno:"
        @keyup="pesquisar()"
        v-model="pesquisaAluno"
      />
      <button class="search-button" @click="pesquisar()">Pesquisar</button>
    </div>

    <table class="table">
      <thead>
        <tr>
          <th>Nome</th>
          <th>Nível de Ensino</th>
          <th>Série/Turma</th>
          <th></th>
        </tr>
      </thead>
      <tbody id="listagemAlunos">
        <tr
          data-id="infoAluno"
          v-for="item in alunosCadastrados"
          :key="item.id"
          :value="item"
        >
          <td>{{ item.nome }}</td>
          <td>{{ item.serie.nivelEnsino }}</td>
          <td>{{ item.serie.serie }}º{{ item.serie.turma }}</td>
          <td>
            <button class="edit-button" @click="editarAluno(item.id)">
              Editar
            </button>
          </td>
          <td>
            <button class="delete-button" @click="excluirAluno(item.id)">
              Excluir
            </button>
          </td>
        </tr>
      </tbody>
    </table>
  </DefaultLayout>
</template>

<script>
import SearchComponent from "../components/SearchComponent.vue";
import SectionComponent from "../components/SectionComponent.vue";
import DefaultLayout from "../layouts/DefaultLayout.vue";

export default {
  name: "ListagemAlunos",

  data() {
    return {
      alunosCadastrados: {},
      pesquisaAluno: "",
      token:""
    };
  },

  methods: {
    carregarTabelaAlunos() {
      fetch("http://172.20.6.225:8080/aluno/cadastrados",
      {
        method: "GET",
        headers: {
          Authorization: `Bearer ${this.token}`, 
        },
      })
        .then((response) => response.json())
        .then((data) => {
          this.alunosCadastrados = data;
        })

        .catch((error) => console.error("Erro ao carregar os alunos:", error));
    },

    excluirAluno(id) {
      fetch(`http://172.20.6.225:8080/aluno/deletar/${id}`, {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${this.token}`, // Adiciona o token no cabeçalho Authorization
        },
      })
        .then((response) => {
          if (response.ok) {
            alert("Aluno excluído com sucesso!");
            this.alunosCadastrados = this.alunosCadastrados.filter(
              (item) => item.id != id
            );
          } else {
            alert("Erro ao excluir o aluno.");
            return response.text().then((text) => {});
          }
        })
        .catch((error) => {
          console.error("Erro ao deletar o aluno:", error);
        });
    },

    editarAluno(id) {
      this.$router.push(`/editar-aluno/${id}`);
    },

    pesquisar() {
      const pesquisaAlunoCorrigida = this.pesquisaAluno
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "");
      console.log(pesquisaAlunoCorrigida);
      fetch(`http://172.20.6.225:8080/aluno/pesquisar/${pesquisaAlunoCorrigida}`,
      {
        method:"GET",
        headers:{
          Authorization: `Bearer ${this.token}`
        }

      })
        .then((response) => response.json())
        .then((data) => {
          console.log(data);
          this.alunosCadastrados = data;
        })

        .catch((error) =>
          console.error("Erro ao carregar disciplinas:", error)
        );
    },

    carregarToken(){
      this.token= localStorage.getItem("accessToken")
    }
  },

  mounted() {
    this.carregarToken();
    this.carregarTabelaAlunos();
  },

  components: {
    SectionComponent,
    SearchComponent,
    DefaultLayout,
  },
};
</script>

<style>
.search-container {
  margin-top: -10px;
  padding: 20px;
}

.search-label {
  display: block;
  color: #552858;
  font-size: 16px;
  margin-bottom: 10px;
}

.search-input {
  width: 60%;
  padding: 8px;
  border: 1px solid #582c5f;
  border-radius: 4px;
  font-size: 14px;
  margin-right: 10px;
}

.search-button {
  background-color: #582c5f;
  color: white;
  border: none;
  padding: 8px 20px;
  border-radius: 5px;
  cursor: pointer;
  font-size: 14px;
  box-shadow: 0 2px 10px rgba(0, 0.1, 0.1, 0.6);
}

.search-button:hover {
  opacity: 0.9;
}
</style>
