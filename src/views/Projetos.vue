<script setup>

import Card from '../components/Card.vue'

import GoblinImg from '../assets/img/goblin.png'
import ErroImg from '../assets/img/erro.png'

const cards = [

    {
        imgUrl: GoblinImg,
        title: "Goblin Company",
        desc: "A Goblin Company é uma marca de roupas com identidade streetwear, criada para transmitir atitude e autenticidade. O projeto consistiu no desenvolvimento de um site simples e funcional, com foco em apresentar de forma visual e atraente as peças da marca, destacando o estilo e a originalidade de cada coleção.",
        linkButton: "https://goblincompany.com.br/"
    },
    {
        imgUrl: ErroImg,
        title: "Em breve...",
        desc: "",
        linkButton: "" 
    },
    {
        imgUrl: ErroImg,
        title: "Em breve...",
        desc: "",
        linkButton: "" 
    }
]

</script>

<template>
    <h1 class="title_main">PROJETOS</h1>
    <main>
        <Card
            v-for="(card, index) in cards"
            :key="index"
            :img-url="card.imgUrl"
            :title="card.title"
            :desc="card.desc"
            :link-button="card.linkButton"
        />
    </main>
</template>

<style scoped>

main{

    display: flex;
    justify-content: space-around;
}

</style>