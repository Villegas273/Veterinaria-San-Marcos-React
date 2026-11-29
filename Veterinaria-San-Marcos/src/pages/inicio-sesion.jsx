
import { useNavigate } from "react-router-dom";
import { Header } from "../components/Header";
import { iniciarSesionAPI } from "../service/api";

export const Inicio_Sesion = () => {
    const navigate = useNavigate();

    function validarCorreo(correo) {
        return correo === "admin@gmail.com";
    }

    function validarPassword(password) {
        return password !== "" && password.length >= 4 && password.length <= 10;
    }

    async function iniciarSesion(event) {
        event.preventDefault();

        const formulario = event.currentTarget;
        const email = formulario.elements.namedItem("email").value.trim();
        const password = formulario.elements.namedItem("password").value.trim();

        if (!validarCorreo(email)) {
            alert("El correo electrónico no es válido.");
            return;
        }

        if (!validarPassword(password)) {
            alert("La contraseña debe tener entre 4 y 10 caracteres.");
            return;
        }

        try {
            await iniciarSesionAPI(email, password);

            localStorage.setItem("rol_usuario", "admin");

            alert("Inicio de sesión exitoso.");

            navigate("/admin");

        } catch (error) {
            alert(error.message);
        }
    }

    return (
        <>
            <Header />

            <div className="container mt-4">
                <h1 className="h1inicio">Iniciar sesión</h1>

                <form onSubmit={iniciarSesion}>
                    <div className="card p-4">
                        <div className="mb-3">
                            <label
                                htmlFor="input-email"
                                className="form-label"
                            >
                                Correo electrónico
                            </label>

                            <input
                                id="input-email"
                                name="email"
                                type="email"
                                className="form-control"
                                placeholder="Ingrese su correo"
                                required
                            />
                        </div>

                        <div className="mb-3">
                            <label
                                htmlFor="input-password"
                                className="form-label"
                            >
                                Contraseña
                            </label>

                            <input
                                id="input-password"
                                name="password"
                                type="password"
                                className="form-control"
                                placeholder="Ingrese su contraseña"
                                required
                            />
                        </div>

                        <button
                            type="submit"
                            className="btn btn-success"
                        >
                            Iniciar sesión
                        </button>
                    </div>
                </form>
            </div>
        </>
    );
};
