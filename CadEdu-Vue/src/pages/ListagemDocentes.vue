<template>
  <DefaultLayout>
    <SectionComponent
      :SectionStyle="'section'"
      SectionName="Docentes Cadastrados"
      @click="carregarTabelaDocentes()"
    />

    <div class="search-container">
      <label class="search-label"> Pesquisar Docente</label>
      <input
        type="text"
        class="search-input"
        placeholder="Digite o nome do docente:"
        @keyup="pesquisar()"
        v-model="pesquisaDocente"
      />
      <button class="search-button" @click="pesquisar()">Pesquisar</button>
    </div>

    <table class="table">
      <thead>
        <tr>
          <th>Nome</th>
          <th>Cargo</th>
          <th>Disciplina Relacionada</th>
          <th></th>
        </tr>
      </thead>
      <tbody id="listagemDocentes">
        <tr
          data-id="infoDocente"
          v-for="item in docentesCadastrados"
          :key="item.id"
          :value="item"
        >
          <td>{{ item.nome }}</td>
          <td>{{ item.cargo }}</td>
          <td>{{ item.disciplina.disc }}</td>
          <td>
            <button
              class="edit-button"
              @click="editarDocente(item.id, item.disciplina.id)"
            >
              Editar
            </button>
          </td>
          <td>
            <button class="delete-button" @click="excluirDocente(item.id)">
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
  name: "ListagemDocentes",

  data() {
    return {
      docentesCadastrados: {},
      pesquisaDocente: "",
      token: "",
    };
  },

  methods: {
    carregarTabelaDocentes() {
      fetch("http://172.20.6.225:8080/docente/cadastrados", {
        method: "GET",
        headers: {
          Authorization: `Bearer ${this.token}`,
        },
      })
        .then((response) => response.json())
        .then((data) => {
          console.log(data);
          this.docentesCadastrados = data;
        })

        .catch((error) => console.error("Erro ao carregar docentes:", error));
    },

    excluirDocente(id) {
      console.log(id);
      fetch(`http://172.20.6.225:8080/docente/deletar/${id}`, {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${this.token}`,
        },
      })
        .then((response) => {
          if (response.ok) {
            alert("Docente excluído com sucesso!");
            this.docentesCadastrados = this.docentesCadastrados.filter(
              (item) => item.id !== id
            );
          } else {
            alert("Erro ao excluir o docente.");
            return response.text().then((text) => {});
          }
        })
        .catch((error) => {
          console.error("Erro ao deletar o docente:", error);
        });
    },

    editarDocente(id, id2) {
      this.$router.push(`/editar-docente/${id}/${id2}`);
    },

    pesquisar() {
      const pesquisaDocenteCorrigida = this.pesquisaDocente
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "");

      console.log(pesquisaDocenteCorrigida);

      fetch(
        `http://172.20.6.225:8080/docente/pesquisar/${pesquisaDocenteCorrigida}`,
        {
          method: "GET",
          headers: {
            Authorization: `Bearer ${this.token}`,
          },
        }
      )
        .then((response) => response.json())
        .then((data) => {
          this.docentesCadastrados = data;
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
    this.carregarTabelaDocentes();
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
</style>
