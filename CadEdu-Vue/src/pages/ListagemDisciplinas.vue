<template>
  <DefaultLayout>
    <SectionComponent
      :SectionStyle="'section'"
      SectionName="Disciplinas Cadastradas"
      @click="carregarTabelaDisciplinas()"
    />
    <div class="search-container">
      <label class="search-label"> Pesquisar Disciplina</label>
      <input
        type="text"
        class="search-input"
        placeholder="Digite o nome da disciplina:"
        @keyup="pesquisar()"
        v-model="pesquisa"
      />
      <button class="search-button" @click="pesquisar()">Pesquisar</button>
    </div>

    <table class="table">
      <thead>
        <tr>
          <th>Disciplina</th>
          <th>Carga Horária</th>
          <th>Nível de Ensino</th>
          <th></th>
        </tr>
      </thead>
      <tbody id="listagemDisciplinas">
        <tr
          data-id="infoDisciplinas"
          v-for="item in disciplinasCadastradas"
          :key="item.id"
          :value="item"
        >
          <td>{{ item.disc }}</td>
          <td>{{ item.ch }}h</td>
          <td>{{ item.serie.nivelEnsino }}</td>
          <td>
            <button class="edit-button" @click="editarDisciplina(item.id)">
              Editar
            </button>
          </td>
          <td>
            <button class="delete-button" @click="excluirDisciplina(item.id)">
              Excluir
            </button>
          </td>
        </tr>
      </tbody>
    </table>
  </DefaultLayout>
</template>

<script>
import SectionComponent from "../components/SectionComponent.vue";
import DefaultLayout from "../layouts/DefaultLayout.vue";

export default {
  name: "ListagemDisciplinas",

  data() {
    return {
      disciplinasCadastradas: {},
      pesquisa: "",
      token: "",
    };
  },

  methods: {
    carregarTabelaDisciplinas() {
      fetch("http://172.20.6.225:8080/disciplina/cadastradas", {
        method: "GET",
        headers: {
          Authorization: `Bearer ${this.token}`,
        },
      })
        .then((response) => response.json())
        .then((data) => {
          this.disciplinasCadastradas = data;
        })

        .catch((error) =>
          console.error("Erro ao carregar disciplinas:", error)
        );
    },

    excluirDisciplina(id) {
      fetch(`http://172.20.6.225:8080/disciplina/deletar/${id}`, {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${this.token}`,
        },
      })
        .then((response) => {
          if (response.ok) {
            alert("Disciplina excluída com sucesso!");
            this.disciplinasCadastradas = this.disciplinasCadastradas.filter(
              (item) => item.id !== id
            );
          } else {
            alert(
              "Erro ao excluir a disciplina. Essa disciplina está associada a outro cadastro, então não pode ser excluída."
            );
            return response.text().then((text) => {});
          }
        })
        .catch((error) => {
          console.error("Erro ao deletar disciplina:", error);
        });
    },

    editarDisciplina(id) {
      this.$router.push(`/editar-disciplina/${id}`);
    },

    pesquisar() {
      const pesquisaCorrigida = this.pesquisa
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "");
      console.log(pesquisaCorrigida);
      fetch(`http://172.20.6.225:8080/disciplina/pesquisar/${pesquisaCorrigida}`, {
        method: "GET",
        headers: {
          Authorization: `Bearer ${this.token}`,
        },
      })
        .then((response) => response.json())
        .then((data) => {
          console.log(data);
          this.disciplinasCadastradas = data;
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
    this.carregarTabelaDisciplinas();
  },

  components: {
    SectionComponent,
    DefaultLayout,
  },
};
</script>

<style>
.table {
  width: 100%;
  border-collapse: collapse;
  margin-top: 20px;
  margin-left: 20px;
}

.table th {
  background-color: #f6eaf8;
  color: #552858;
  text-align: left;
  padding: 10px;
  font-size: 16px;
  font-weight: normal;
}

.table td {
  padding: 12px;
  border-bottom: 1px solid white;
  font-size: 14px;
}
.edit-button {
  background-color: #582c5f;
  color: white;
  border: none;
  padding: 5px 15px;
  border-radius: 5px;
  cursor: pointer;
  font-size: 12px;
  box-shadow: 0 2px 5px rgba(0, 0.1, 0.1, 0.3);
}

.edit-button:hover {
  opacity: 0.9;
}

.delete-button {
  background-color: #582c5f;
  color: white;
  border: none;
  padding: 5px 15px;
  border-radius: 5px;
  cursor: pointer;
  font-size: 12px;
  box-shadow: 0 2px 5px rgba(0, 0.1, 0.1, 0.3);
}

.delete-button:hover {
  opacity: 0.9;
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

.search-container {
  margin-top: -10px;
  padding: 20px;
}
</style>
