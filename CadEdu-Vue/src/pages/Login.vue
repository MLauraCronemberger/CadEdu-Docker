<template>
  <LoginLayout>
    <div class="container-login">
      <div class="access-card">
        <h1>CadEdu</h1>
        <h2>Faça o seu Login</h2>

        <form>
          <div class="section-access">
            <label for="email">E-mail Institucional</label>
            <input type="email" id="email" v-model="loginUsuario.email" />
          </div>

          <div class="section-access">
            <label for="senha">Senha</label>
            <input
              type="password"
              id="senha"
              v-model="loginUsuario.senha"
              @keypress.enter="login()"
            />
          </div>

          <button type="button" class="login-btn" @click="login()">
            Login
          </button>
        </form>

        <div class="footer-links">
          <router-link to="/cadastro"
            >Não tem uma conta? Cadastre-se!</router-link
          >
        </div>

        <div class="footer-links">
          <a href="#" class="forgot-password">Esqueceu sua senha?</a>
        </div>
      </div>
    </div>
  </LoginLayout>
</template>

<script>
import LoginLayout from "../layouts/LoginLayout.vue";

export default {
  name: "Login",

  data() {
    return {
      loginUsuario: {
        email: "",
        senha: "",
      },
    };
  },

  methods: {
    login() {
      console.log(this.loginUsuario);

      fetch("http://172.20.6.225:8080/login", {
        method: "POST", // HTTP method
        headers: {
          "Content-Type": "application/json", // Specify the content type
        },
        body: JSON.stringify(this.loginUsuario), // Convert data to JSON string
      })
        .then(async (r) => {
          if (r.ok) {
            const responseData = await r.json();
            localStorage.setItem("accessToken", responseData.accessToken);
            alert("Usuário liberado!");
            this.$router.push("/menu");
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
  },

  components: {
    LoginLayout,
  },
};
</script>

<style scoped>
.container-login {
  width: 100%;
  padding: 20px;
  display: contents;
}

.access-card {
  background-color: white;
  border-radius: 8px;
  padding: 30px;
  box-shadow: 0 4px 8px rgba(0, 0.1, 0.1, 0.6);
  text-align: center;
  width: 420px;
}

.access-card h1 {
  color: #552858;
  font-size: 28px;
  margin-bottom: 10px;
}

.access-card h2 {
  color: #440648;
  font-size: 18px;
  font-weight: 400;
  margin-bottom: 25px;
}

.section-access {
  margin-bottom: 8px;
  text-align: left;
}

.section-access label {
  display: block;
  margin-bottom: 5px;
  color: #440648;
  font-size: 14px;
}

.section-access input {
  width: 100%;
  padding: 8px;
  border: 1px solid #582c5f;
  border-radius: 4px;
  font-size: 14px;
  margin-top: 5px;
  margin-bottom: 10px;
}

.login-btn {
  margin-top: 15px;
  background-color: #582c5f;
  color: white;
  border: none;
  padding: 12px 60px;
  border-radius: 5px;
  cursor: pointer;
  font-size: 15px;
  margin-right: 10px;
  box-shadow: 0 2px 10px rgba(0, 0.1, 0.1, 0.6);
  width: 100%;
}

.login-btn:hover {
  opacity: 0.9;
}

.footer-links {
  font-size: 14px;
  color: #440648;
  margin-top: 20px;
}

.footer-links a {
  color: #552858;
  text-decoration: none;
}

.footer-links a:hover {
  opacity: 0.8;
}

.forgot-password {
  display: block;
  margin-top: 10px;
  font-size: 14px;
}
</style>
