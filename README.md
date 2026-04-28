# API de Gestión de Clientes

API REST desarrollada con **Node.js** y **Express** que permite realizar operaciones CRUD para la gestión de clientes.

---

## Funcionalidades

* Crear cliente
* Obtener lista de clientes
* Actualizar cliente
* Eliminar cliente

---

## Tecnologías

* Node.js
* Express
* MongoDB
* Mongoose

---

## 📦 Instalación

1. Clonar el repositorio:

```bash
git clone https://github.com/TU_USUARIO/clientes-api.git
cd clientes-api
```

2. Instalar dependencias:

```bash
npm install
```

---

## ⚙️ Configuración

Crear un archivo `.env` en la raíz del proyecto con lo siguiente:

```
MONGODB_URI=tu_cadena_de_conexion
PORT=8000
```

---

##  Ejecución

### Modo desarrollo:

```bash
npm run dev
```

### Modo producción:

```bash
npm start
```

---

##  Endpoints principales

* `GET /clientes` → Obtener todos los clientes
* `POST /clientes` → Crear cliente
* `PUT /clientes/:id` → Actualizar cliente
* `DELETE /clientes/:id` → Eliminar cliente

---

## 📂 Estructura del proyecto

```
src/
 ├── controller/
 ├── services/
 ├── model/
 ├── routes.js
 ├── app.js
```

---

## 👨‍💻 Autor

Desarrollado por Neftali Andrade
