import ClienteService from "../services/clientes.service.js";
const clienteService = new ClienteService();
// POST /clientes
async function create(req, res) {
    try {
        const { nombre, apellido, email, telefono, direccion, edad } = req.body;
        const data = {
            nombre,
            apellido,
            email,
            telefono,
            direccion,
            edad
        };
        const cliente = await clienteService.create(data);
        res.status(201).json(cliente);
    }
    catch (error) {
        console.log(error);
        res.status(500).send();
    }
}
// GET /clientes/:id
async function find(req, res) {
    try {
        const id = req.params.id;
        const cliente = await clienteService.find(id);
        res.status(200).json(cliente);
    }
    catch (error) {
        console.log(error);
        res.status(500).send();
    }
}
// GET /clientes
async function findAll(req, res) {
    try {
        const clientes = await clienteService.findAll();
        res.status(200).json(clientes);
    }
    catch (error) {
        console.log(error);
        res.status(500).send();
    }
}
// PUT /clientes/:id
async function update(req, res) {
    try {
        const id = req.params.id;
        const { nombre, apellido, email, telefono, direccion, edad } = req.body;
        const data = {
            nombre,
            apellido,
            email,
            telefono,
            direccion,
            edad
        };
        const cliente = await clienteService.update(id, data);
        res.status(200).json(cliente);
    }
    catch (error) {
        console.log(error);
        res.status(500).send();
    }
}
// DELETE /clientes/:id
async function deleteCliente(req, res) {
    try {
        const id = req.params.id;
        await clienteService.delete(id);
        res.status(204).send();
    }
    catch (error) {
        console.log(error);
        res.status(500).send();
    }
}
export { create, find, findAll, update, deleteCliente };
