import Clientes from "../model/clientes.js";
export default class ClienteService {
    // crear
    async create(data) {
        const cliente = new Clientes();
        cliente.create(data);
        return await cliente.save();
    }
    // info de un cliente específico
    async find(id) {
        const cliente = new Clientes();
        return await cliente.find(id);
    }
    // actualizar cliente
    async update(id, data) {
        const cliente = new Clientes();
        await cliente.find(id);
        cliente.update(data);
        return await cliente.save();
    }
    // eliminar cliente
    async delete(id) {
        const cliente = new Clientes();
        return await cliente.delete(id);
    }
    // obtener todos (extra útil)
    async findAll() {
        // aquí sí usamos directamente el modelo de mongoose
        const { default: mongoose } = await import("mongoose");
        const ClienteModel = mongoose.model("Cliente");
        return await ClienteModel.find();
    }
}
