import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ProductoModel } from '../../models/producto.model';
import { ProductoService } from '../../service/productos.service';

declare var bootstrap: any;
@Component({
  selector: 'app-productos',
  imports: [FormsModule],
  templateUrl: './productos.html',
  styleUrl: './productos.css',
})

export class Productos {
  productos: ProductoModel[] = [];
  productoSeleccionado: ProductoModel | null = null;

  producto: ProductoModel = {
    id: 0,
    nombre: "",
    precio: 0,
    categoria: "Bebida"
  }

  enEdicion = false;

  constructor(private proServ: ProductoService) {
  }

  ngOnInit(): void {
    this.listar();
  }

  listar() {
    this.productos = this.proServ.findAll();
  }

  guardar() {
    if (this.enEdicion) {
      this.actualizar();
    } else {
      const producto = this.producto
      if (producto.nombre.length < 3 || producto.precio <= 0) {
        alert('Datos inválidos');
        return;
      }
      this.proServ.save({...this.producto});
    }
    this.limpiar();
  }

  actualizar() {
    const producto = this.producto
    if (producto.nombre.length < 3 || producto.precio <= 0) {
      alert('Datos inválidos');
      return;
    }
    this.proServ.update({...this.producto});
    this.limpiar();
  }

  eliminar(id: number) {
    this.proServ.delete(id)
    this.listar();
  }

  editar(producto: ProductoModel) {
    this.producto = { ...producto };
    this.enEdicion = true;
  }

  limpiar() {
    this.producto = { id: 0, nombre: "", precio: 0, categoria: "Bebida" };
    this.enEdicion = false;
  }

  abrirModal(producto: ProductoModel) {
    this.productoSeleccionado = producto;
    const modal = new bootstrap.Modal(document.getElementById('modalEliminar'));
    modal.show();
  }

  confirmarEliminar() {
    if (this.productoSeleccionado) {
      this.eliminar(this.productoSeleccionado.id);
      const modal = bootstrap.Modal.getInstance(document.getElementById('modalEliminar'));
      modal.hide();
    }
  }

}
