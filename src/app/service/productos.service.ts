import { Injectable } from "@angular/core";
import { ProductoModel } from "../models/producto.model";

@Injectable({
    providedIn: 'root'
})
export class ProductoService{

    productos : ProductoModel[] = [];
    idContador = 0;

    constructor() {
        this.productos = [
            {id:1, nombre:"Agua", precio:12, categoria:"Bebida"},
            {id:2, nombre:"Bolillo", precio:8, categoria:"Comida"},
            {id:3, nombre:"Jabón", precio:20, categoria:"Limpieza"},
        ]
        this.idContador = 3;
    }

    save(productoNuevo:ProductoModel){
        productoNuevo.id = ++this.idContador
        this.productos.push(productoNuevo)
    }

    findOneById(id:number) : ProductoModel | undefined{
        return this.productos.find(producto => producto.id === id)
    }

    update(producto:ProductoModel){
        const pro = this.findOneById(producto.id)
        if(pro){
            pro.nombre = producto.nombre
            pro.precio = producto.precio
            pro.categoria = producto.categoria
        }
    }

    findAll(){
        return this.productos;
    }

    delete(id:number){
        this.productos = this.productos.filter(producto => producto.id !== id)
    }

}