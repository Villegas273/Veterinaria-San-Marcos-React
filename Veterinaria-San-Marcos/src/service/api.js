
const API_URL = "http://localhost:3000/api";

// Iniciar sesión
export async function iniciarSesionAPI(correo, password) {
    const respuesta = await fetch(`${API_URL}/auth/login`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({ correo, password })
    });

    const data = await respuesta.json();

    if (!respuesta.ok) {
        throw new Error(data.mensaje || "Error al iniciar sesión");
    }

    localStorage.setItem("token", data.token);

    return data;
}

// Obtener productos (GET público)
export async function obtenerProductosAPI() {
    const respuesta = await fetch(`${API_URL}/productos`);

    const data = await respuesta.json();

    if (!respuesta.ok) {
        throw new Error(data.mensaje || "Error al obtener productos");
    }

    return data;
}

// Función para operaciones que requieren autenticación
async function peticionAdmin(url, metodo, datos = null) {
    const token = localStorage.getItem("token");

    if (!token) {
        throw new Error("Debes iniciar sesión como administrador.");
    }

    const opciones = {
        method: metodo,
        headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${token}`
        }
    };

    if (datos !== null) {
        opciones.body = JSON.stringify(datos);
    }

    const respuesta = await fetch(`${API_URL}${url}`, opciones);

    const data = await respuesta.json();

    if (!respuesta.ok) {
        throw new Error(data.mensaje || "Error en la operación");
    }

    return data;
}

// Agregar producto (POST)
export function crearProductoAPI(producto) {
    return peticionAdmin("/productos", "POST", producto);
}

// Editar producto (PUT)
export function actualizarProductoAPI(id, producto) {
    return peticionAdmin(`/productos/${id}`, "PUT", producto);
}

// Eliminar producto (DELETE)
export function eliminarProductoAPI(id) {
    return peticionAdmin(`/productos/${id}`, "DELETE");
}
