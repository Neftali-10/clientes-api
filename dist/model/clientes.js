import mongoose, { model, Schema } from "mongoose";
const clienteSchema = new Schema({
    nombre: { type: String, required: true },
    apellido: { type: String, required: true },
    email: { type: String, required: true },
    telefono: { type: String, required: true },
    direccion: { type: String, required: true },
    edad: { type: Number, required: true }
});
const ClienteModel = model("Cliente", clienteSchema);
export default class Clientes {
    id;
    nombre;
    apellido;
    email;
    telefono;
    direccion;
    edad;
    // CREATE
    create(data) {
        this.nombre = data.nombre;
        this.apellido = data.apellido;
        this.email = data.email;
        this.telefono = data.telefono;
        this.direccion = data.direccion;
        this.edad = data.edad;
        return true;
    }
    // READ
    async find(id) {
        const dataDB = await ClienteModel.findById(id).exec();
        if (!dataDB) {
            throw new Error("Cliente no encontrado");
        }
        this.id = dataDB.id;
        this.nombre = dataDB.nombre;
        this.apellido = dataDB.apellido;
        this.email = dataDB.email;
        this.telefono = dataDB.telefono;
        this.direccion = dataDB.direccion;
        this.edad = dataDB.edad;
        return {
            id: this.id,
            nombre: this.nombre,
            apellido: this.apellido,
            email: this.email,
            telefono: this.telefono,
            direccion: this.direccion,
            edad: this.edad
        };
    }
    // UPDATE (en memoria)
    update(data) {
        this.nombre = data.nombre ?? this.nombre;
        this.apellido = data.apellido ?? this.apellido;
        this.email = data.email ?? this.email;
        this.telefono = data.telefono ?? this.telefono;
        this.direccion = data.direccion ?? this.direccion;
        this.edad = data.edad ?? this.edad;
    }
    // DELETE
    async delete(id) {
        await ClienteModel.findByIdAndDelete(id);
        return true;
    }
    // SAVE (create or update)
    async save() {
        if (this.id) {
            // UPDATE
            await ClienteModel.findByIdAndUpdate(this.id, {
                nombre: this.nombre,
                apellido: this.apellido,
                email: this.email,
                telefono: this.telefono,
                direccion: this.direccion,
                edad: this.edad
            });
        }
        else {
            // CREATE
            const newCliente = await ClienteModel.create({
                nombre: this.nombre,
                apellido: this.apellido,
                email: this.email,
                telefono: this.telefono,
                direccion: this.direccion,
                edad: this.edad
            });
            this.id = newCliente._id.toString();
        }
        return {
            id: this.id,
            nombre: this.nombre,
            apellido: this.apellido,
            email: this.email,
            telefono: this.telefono,
            direccion: this.direccion,
            edad: this.edad
        };
    }
}
