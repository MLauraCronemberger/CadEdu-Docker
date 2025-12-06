import { createRouter, createWebHistory } from "vue-router";

import Menu from "../pages/Menu.vue";
import Cadastro from "../pages/Cadastro.vue";
import CadastroDisciplina from "../pages/CadastroDisciplina.vue";
import CadastroSerie from "../pages/CadastroSerie.vue";
import CadastroDocente from "../pages/CadastroDocente.vue";
import CadastroAluno from "../pages/CadastroAluno.vue";
import EditarAluno from "../pages/EditarAluno.vue";
import EditarDisciplina from "../pages/EditarDisciplina.vue";
import EditarDocente from "../pages/EditarDocente.vue";
import EditarSerie from "../pages/EditarSerie.vue";
import ListagemSeries from "../pages/ListagemSeries.vue";
import ListagemDisciplinas from "../pages/ListagemDisciplinas.vue";
import ListagemDocentes from "../pages/ListagemDocentes.vue";
import ListagemAlunos from "../pages/ListagemAlunos.vue";
import Login from "../pages/Login.vue";
import CadastroLogin from "../pages/CadastroLogin.vue";

const routes = [
  { path: "/", name: "login", component: Login, meta: { requiresAuth: false } },
  {
    path: "/cadastro",
    component: CadastroLogin,
    meta: { requiresAuth: false },
  },
  { path: "/menu", component: Menu, meta: { requiresAuth: true } },
  {
    path: "/cadastro-geral",
    component: Cadastro,
    meta: { requiresAuth: true },
  },
  {
    path: "/cadastro-disciplina",
    component: CadastroDisciplina,
    meta: { requiresAuth: true },
  },
  {
    path: "/cadastro-serie",
    component: CadastroSerie,
    meta: { requiresAuth: true },
  },
  {
    path: "/cadastro-docente",
    component: CadastroDocente,
    meta: { requiresAuth: true },
  },
  {
    path: "/cadastro-aluno",
    component: CadastroAluno,
    meta: { requiresAuth: true },
  },
  {
    path: "/editar-aluno/:id",
    component: EditarAluno,
    meta: { requiresAuth: true },
  },
  {
    path: "/editar-disciplina/:id",
    component: EditarDisciplina,
    meta: { requiresAuth: true },
  },
  {
    path: "/editar-docente/:id/:id2",
    component: EditarDocente,
    meta: { requiresAuth: true },
  },
  {
    path: "/editar-serie/:id",
    component: EditarSerie,
    meta: { requiresAuth: true },
  },
  {
    path: "/listagem-series",
    component: ListagemSeries,
    meta: { requiresAuth: true },
  },
  {
    path: "/listagem-disciplinas",
    component: ListagemDisciplinas,
    meta: { requiresAuth: true },
  },
  {
    path: "/listagem-docentes",
    component: ListagemDocentes,
    meta: { requiresAuth: true },
  },
  {
    path: "/listagem-alunos",
    component: ListagemAlunos,
    meta: { requiresAuth: true },
  },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

router.beforeEach((to, from, next) => {
  console.log(to.meta);
  const token = localStorage.getItem("accessToken");
  if (to.meta.requiresAuth && !token) {
    next({ name: "login" });
  } else {
    next();
  }
});

export default router;
