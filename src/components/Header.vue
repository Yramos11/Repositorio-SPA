<script setup>
</script>

<template>

<header class="header">
  <div>
    <img class="logo" src="../assets/img/logo.png" alt="logo">
  </div>
  <nav>
    <ul>
      <li><router-link to="/" exact-active-class="active">Sobre</router-link></li>
      <li><router-link to="/tecnologias" exact-active-class="active">Tecnologias</router-link></li>
      <li><router-link to="/projetos" exact-active-class="active">Projetos</router-link></li>
    </ul>
  </nav>
</header>

</template>

<style scoped>

.header{

  display: flex;
  flex-direction: column;
  align-items: center;
  background-color: var(--marrom);
  padding: 1em 0;
  box-shadow: 0px 10px 10px var(--marrom);
}

.logo{

  width: 100px;
}

nav ul{

  padding-top: 1em;
  display: flex;
  gap: 20px;
}

nav ul li{

  font-size: 1em;
  text-transform: uppercase;
  font-weight: bold;
  cursor: pointer;
}

nav ul li a{

  color: var(--branco);
}

nav ul li a:hover{

  color: var(--pele);
}

nav ul li a.active{

  color: var(--pele);
  border-bottom: 2px solid var(--pele);
}

</style>