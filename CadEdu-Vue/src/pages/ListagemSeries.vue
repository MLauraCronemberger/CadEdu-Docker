<template>
  <DefaultLayout>
    <SectionComponent
      :SectionStyle="'section'"
      SectionName="Séries Cadastradas"
      @click="carregarTabelaSeries()"
    />

    <div class="search-container">
      <label class="search-label"> Pesquisar Série</label>
      <input
        type="text"
        class="search-input"
        placeholder="Digite o número da série:"
        @keyup="pesquisar()"
        v-model="pesquisaSerie"
      />
      <button class="search-button" @click="pesquisar()">Pesquisar</button>
    </div>

    <table class="table">
      <thead>
        <tr>
          <th>Série</th>
          <th>Turma</th>
          <th>Nível de Ensino</th>
          <th></th>
        </tr>
      </thead>
      <tbody id="listagemSeries">
        <tr
          data-id="infoSerie"
          v-for="item in serieCadastrada"
          :key="item.id"
          value="item"
        >
          <td>{{ item.serie }}º</td>
          <td>{{ item.turma }}</td>
          <td>{{ item.nivelEnsino }}</td>
          <td>
            <button class="edit-button" @click="editarSerie(item.id)">
              Editar
            </button>
          </td>
          <td>
            <button class="delete-button" @click="excluirSerie(item.id)">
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
  name: "ListagemSeries",
  data() {
    return {
      serieCadastrada: {},
      pesquisaSerie: "",
      token: "",
    };
  },

  methods: {
    carregarTabelaSeries() {
      if (this.token) {
        fetch("http://172.20.6.225:8080/serie/cadastradas", {
          method: "GET",
          headers: {
            Authorization: `Bearer ${this.token}`, // Adiciona o token no cabeçalho Authorization
          },
        })
          .then((response) => {
            if (!response.ok) {
              throw new Error("Falha ao carregar as séries.");
            }
            return response.json();
          })
          .then((data) => {
            this.serieCadastrada = data;
          })
          .catch((error) => {
            console.error(error.message);
          });
      } else {
        console.error("Token de autenticação não encontrado.");
      }
    },

    excluirSerie(id) {
      console.log(id);
      fetch(`http://172.20.6.225:8080/serie/deletar/${id}`, {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${this.token}`, // Adiciona o token no cabeçalho Authorization
        },
      })
        .then((response) => {
          if (response.ok) {
            alert("Série excluída com sucesso!");
            this.serieCadastrada = this.serieCadastrada.filter(
              (item) => item.id !== id
            );
          } else {
            alert(
              "Erro ao excluir a série. Essa série está associada a outro cadastro, então não pode ser excluída."
            );
            return response.text().then((text) => {});
          }
        })
        .catch((error) => {
          console.error("Erro ao deletar série:", error);
        });
    },

    editarSerie(id) {
      this.$router.push(`/editar-serie/${id}`);
    },

    pesquisar() {
      const pesquisaSerieCorrigida = this.pesquisaSerie.replace(
        /[^a-zA-Z0-9\s]/g,
        ""
      );
      console.log(pesquisaSerieCorrigida);

      fetch(`http://172.20.6.225:8080/serie/pesquisar/${pesquisaSerieCorrigida}`, {
        method: "GET",
        headers: {
          Authorization: `Bearer ${this.token}`, // Adiciona o token no cabeçalho Authorization
        },
      })
        .then((response) => response.json())
        .then((data) => {
          this.serieCadastrada = data;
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
    this.carregarTabelaSeries();
  },

  components: {
    SectionComponent,
    SearchComponent,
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
