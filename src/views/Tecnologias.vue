<template>
    <h1 class="title_main">TECNOLOGIAS</h1>
    <main>
        <div>
            <h2>Html</h2>
            <img src="../assets/img/html.png" alt="html">
        </div>
        <div>
            <h2>Css</h2>
            <img src="../assets/img/css.png" alt="css">
        </div>
        <div>
            <h2>JavaScript</h2>
            <img src="../assets/img/js.png" alt="js">
        </div>
        <div>
            <h2>Bootstrap</h2>
            <img src="../assets/img/bootstrap.png" alt="bootstrap">
        </div>
        <div>
            <h2>MySQL</h2>
            <img src="../assets/img/mysql.png" alt="mysql">
        </div>
        <div>
            <h2>Postgres</h2>
            <img src="../assets/img/postgres.png" alt="postgres">
        </div>
        <div>
            <h2>NodeJS</h2>
            <img src="../assets/img/node.png" alt="node">
        </div>
        <div>
            <h2>Vue</h2>
            <img src="../assets/img/vue.png" alt="vue">
        </div>        
        <div>
            <h2>Git</h2>
            <img src="../assets/img/git.png" alt="vue">
        </div>        
    </main>
</template>

<style scoped>

h1{

    margin-bottom: .7em;
}

main{

    display: grid;
    grid-template-columns: repeat(3, 1fr);
    justify-items: center;
    gap: 30px;
    padding-bottom: 2em;
}

main h2{

    text-align: center;
    font-weight: bold;
    text-transform: uppercase;
    font-size: 1.1em;
    margin-bottom: .3em;
    color: var(--marrom);
}

</style>