<script setup>

defineProps({

    imgUrl: String,
    title: String,
    desc: String,
    linkButton: String
})

</script>

<template>

<section class="card">
    <img :src="imgUrl" alt="banner">
    <h2>{{ title }}</h2>
    <p>{{ desc }}</p>
    <a v-if="linkButton" :href="linkButton" target="_blank"><button>Visualizar</button></a>
</section>

</template>

<style scoped>

.card{

    width: 300px;
    border: 1px solid var(--marrom);
    padding: .5em;
    border-radius: 5px;
    margin: 1.5em 0;
    text-align: center;
}

.card img{

    width: 100%;
    border-radius: 5px;
}

.card h2{

    font-weight: bold;
    text-transform: uppercase;
    margin: .7em 0;
}

.card p{

    line-height: 1.4em;
}

.card button{

    background-color: var(--bege-amadeirado);
    color: var(--branco);
    padding: .5em 1em;
    text-transform: uppercase;
    border: 1px solid var(--preto);
    border-radius: 5px;
    cursor: pointer;
    margin-top: 1em;
    font-size: 1em;
}

</style>