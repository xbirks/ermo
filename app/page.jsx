import "./cerrada-global.scss";
import estilos from "./cerrada.module.scss";
import logo from "@/app/assets/logo/ERMO_tinta.svg";

// Web cerrada mientras se rehace (30-nov-2026). La portada anterior
// (IndexMaster) queda en git. Ver también la regla de next.config.js.
export const metadata = {
    title: "ERMO",
    description: "Estamos rehaciendo la web de ERMO. Para cualquier proyecto, escribe a andresortega@ermo.es.",
    alternates: { canonical: "https://www.ermo.es" },
    robots: { index: true, follow: true },
};

export default function HomePage() {
    return (
        <>
            <link rel="stylesheet" href="https://use.typekit.net/cbv1cvv.css" precedence="default" />
            <main className={estilos.pagina}>
                <img className={estilos.logo} src={logo.src} width={120} alt="ERMO" />
                <h1 className={estilos.titular}>
                    <span className={estilos.linea1}>Estamos rehaciendo la web.</span>
                    <span className={estilos.linea2}>Mientras tanto, escríbenos.</span>
                </h1>
                <a className={estilos.boton} href="mailto:andresortega@ermo.es">andresortega@ermo.es</a>
                <p className={estilos.pie}>
                    <a href="/legal/aviso-legal">Aviso legal</a>
                    <a href="/legal/politica-de-privacidad">Privacidad</a>
                    <a href="/legal/aviso-de-cookies">Cookies</a>
                </p>
            </main>
        </>
    );
}
