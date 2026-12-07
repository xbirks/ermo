"use client";

import { usePathname } from 'next/navigation';
import Header from './header.jsx';
import Footer from './footer/footer.jsx';
import Spacer from '../buttons/spacer.jsx';
import CookieConsent from './cookies/cookieConsent';

// Envoltorio del cromo de la web pública: header, footer y banner de
// cookies. (El cursor personalizado se quitó en la tirita de estilo de
// septiembre 2026.)
//
// Las herramientas internas no deben llevar nada de esto. El banner de
// cookies no tiene sentido en una zona privada tras contraseña, y
// además tapaba parte del contenido.
//
// Se decide por la ruta en el cliente porque el layout raíz de Next 14
// no recibe la URL como parámetro.

// Web cerrada mientras se rehace (30-nov-2026): sin cabecera, pie ni aviso de
// cookies de la web antigua en ninguna ruta. Poner a false para reabrirla.
const WEB_CERRADA = true;

const RUTAS_SIN_CROMO = ['/interno/finanzas'];

// La landing de Automaker trae su propia cabecera y su propio diseño: sin
// la cabecera, el pie, el cursor ni el aviso de cookies de ERMO (decisión
// del propietario). Como no pregunta, Google Analytics y Clarity solo se
// cargan allí si la persona ya los aceptó en otra página de ermo.es (ver
// app/lib/consentimiento.js); Vercel Analytics, sin cookies, mide siempre.
const RUTAS_CROMO_PROPIO = ['/automaker'];

const empiezaPor = (ruta, lista) => lista.some((r) => ruta?.startsWith(r));

export function CabeceraPublica() {
    const ruta = usePathname();
    if (WEB_CERRADA) return null;
    if (empiezaPor(ruta, RUTAS_SIN_CROMO)) return null;
    if (empiezaPor(ruta, RUTAS_CROMO_PROPIO)) return null;
    return (
        <>
            <Header />
            <CookieConsent />
        </>
    );
}

export function PiePublico() {
    const ruta = usePathname();
    if (WEB_CERRADA) return null;
    if (empiezaPor(ruta, RUTAS_SIN_CROMO) || empiezaPor(ruta, RUTAS_CROMO_PROPIO)) return null;
    return (
        <>
            <Spacer className="spacer-xl" />
            <Footer />
        </>
    );
}
