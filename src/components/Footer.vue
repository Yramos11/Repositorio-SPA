<template>

<footer>
    <div>
        <img class="logo" src="../assets/img/logo.png" alt="logo">
    </div>
    <div>
        <h3>Contato</h3>
        <div>
            <a href="https://www.linkedin.com/in/yan-ramos-033a06233/" target="_blank"><img src="../assets/img/linkedin.png" alt="linkedin"></a>
            <a href="https://github.com/Yramos11" target="_blank"><img src="../assets/img/github.png" alt="github"></a>
        </div>
    </div>    
</footer>

</template>

<style scoped>

footer{

    background-color: var(--marrom);
    box-shadow: 0px 10px 10px 20px var(--marrom);
    padding: 1em 0;
    display: flex;
    justify-content: space-around;
}

.logo{

    width: 200px;
}

h3{

    color: var(--branco);
    text-align: center;
    margin-bottom: 1em;
    font-weight: bold;
    text-transform: uppercase;
    font-size: 1.5em;
}

img{

    cursor: pointer;
    margin: 0 .5em;
}

</style>