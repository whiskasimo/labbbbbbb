<template>
    <div>
        <div class="header">
            <div class="lang-navbar">
                <div class="container">
                    <div class="row align-items-center">

                        <div class="col-md-2">
                            <br>
                            <img class="logo img-fluid" src="/public/inc/images/logo.png" alt="Логотип">
                        </div>

                        <div class="col-md-10">
                            <nav class="nav justify-content-end">
                                <a class="nav-link" href="#">Портфолио</a>
                                <a class="nav-link" href="#">Достижения</a>
                                <a class="nav-link" href="#">Наши студии</a>
                                <a class="nav-link" href="#">Филиалы</a>
                            </nav>
                        </div>

                    </div>
                </div>
            </div>
        </div>

        <nav class="navbar">
            <div class="container">
                <router-link class="navbar-brand" to="/">Главная</router-link>
                <router-link class="nav-link" to="/photographers">Фотографы</router-link>
                <router-link class="nav-link" to="/types">Типы съёмки</router-link>
                <router-link class="nav-link" to="/services">Услуги</router-link>
                <router-link class="nav-link" to="/clients">Клиенты</router-link>
                <router-link class="nav-link" to="/orders">Заказы</router-link>
            </div>
        </nav>
    </div>
</template>

<script>
    export default {}
</script>

<style scoped>
    .logo {
        max-width: 120px;
    }
</style>