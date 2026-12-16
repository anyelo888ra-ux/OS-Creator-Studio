<div align="center">

<img src="assets/banners/banner.svg" width="100%" alt="OS Creator Studio"/>

# OS Creator Studio
**Design it. Simulate it. Make it yours.**

[![Build](https://github.com/anyelo888ra-ux/OS-Creator-Studio/actions/workflows/pages.yml/badge.svg)](https://github.com/anyelo888ra-ux/OS-Creator-Studio/actions)
[![Public](https://img.shields.io/badge/GitHub-Public-00c9a7?logo=github)](https://github.com/anyelo888ra-ux/OS-Creator-Studio)
[![Status](https://img.shields.io/badge/Status-Early%20Development-orange)](https://github.com/anyelo888ra-ux/OS-Creator-Studio/issues)

**A creative workshop for building original mobile and desktop operating-system experiences.**

[Repository](https://github.com/anyelo888ra-ux/OS-Creator-Studio) · [Early access](https://github.com/anyelo888ra-ux/OS-Creator-Studio/issues/new?template=early-access.yml) · [Report a bug](https://github.com/anyelo888ra-ux/OS-Creator-Studio/issues/new?template=bug-report.yml)
</div>

---

## 🇪🇸 Español

### ¿Qué es OS Creator Studio?
OS Creator Studio es una plataforma en desarrollo para diseñar sistemas operativos originales, probarlos en un simulador interactivo y exportar sus proyectos para continuar desarrollándolos.

Incluye categorías móviles inspiradas en Android/iOS y categorías de escritorio inspiradas en Linux/macOS/Windows, además de experiencias creadas desde cero. Las plantillas serán puntos de partida originales, no copias de interfaces, marcas ni código propietario.

### Primera experiencia
1. **Startup sequence:** una consola muestra el arranque de la simulación.
2. **Configuración inicial:** define el nombre de tu empresa o estudio y el nombre base de tus OS.
3. **Guardado persistente:** la configuración se conserva localmente en el navegador.
4. **Sede 3D en tiempo real:** explora una casa construida con geometría 3D WebGL/Three.js. Gira la cámara con el ratón, acerca o aleja la vista y entra en la oficina.
5. **Creator tutorial:** un recorrido guiado explica las áreas y controles.
6. **Proyectos:** crea registros iniciales para sistemas móviles o de escritorio.

### Estado actual

| Función | Estado |
|---|---|
| Animación de inicio y consola | Disponible |
| Configuración de empresa y base OS | Disponible |
| Persistencia local | Disponible |
| Mundo 3D WebGL con casa, cielo, carretera y coches | Preview |\n| Interior de oficina 3D con escritorios, monitores y owner | Preview |\n| Cámara 3D: rotación y zoom | Disponible |
| Tutorial guiado | Disponible |
| Lista y creación de proyectos | Starter |
| Editor visual de sistemas | En desarrollo |
| Simulador completo de OS | Planeado |
| Exportación ZIP / código | Planeado |
| Sincronización en la nube | Planeado |

**Importante:** el preview actual es una simulación 3D interactiva ejecutada en el navegador mediante WebGL; no es una máquina virtual. No es una máquina virtual ni instala Android, iOS, Windows, macOS o Linux. La exportación de sistemas instalables requerirá herramientas y etapas de desarrollo adicionales.

### Early Access y comunidad
¿Quieres probar funciones antes del lanzamiento general? Abre un issue con la plantilla **Early Access Request**:

- [Solicitar acceso anticipado](https://github.com/anyelo888ra-ux/OS-Creator-Studio/issues/new?template=early-access.yml)
- [Reportar un bug](https://github.com/anyelo888ra-ux/OS-Creator-Studio/issues/new?template=bug-report.yml)
- [Proponer una función](https://github.com/anyelo888ra-ux/OS-Creator-Studio/issues/new?template=feature-request.yml)

Un workflow bot confirma automáticamente la recepción de issues. La confirmación no concede acceso: un mantenedor debe revisar y responder la solicitud.

### Desarrollo local
Requisitos: Node.js 20 o superior.

```bash
git clone https://github.com/anyelo888ra-ux/OS-Creator-Studio.git
cd OS-Creator-Studio
npm install
npm run dev
```

Para compilar: `npm run build`.

### GitHub Pages
El workflow de Pages compila y publica el sitio desde main. En GitHub configura **Settings → Pages → Build and deployment → Source: GitHub Actions** si todavía no está habilitado.

---

## 🇬🇧 English
OS Creator Studio is an early-development platform for designing original mobile and desktop operating-system experiences, testing them in a browser simulator, and exporting project source for further development.

The first preview includes an animated startup console, company and OS-base onboarding, browser-local persistence, a real-time Three.js home-office world with an outdoor neighborhood, moving cars, and an explorable office interior, a guided tutorial, and starter project records.

The current preview is **not a virtual machine** and does not install or boot real operating systems. A full visual editor, richer simulation runtime, and export pipeline are planned.

### Contributing
Please read AGENTS.md, AI_TEAM.md, CHATGPT.md, and CONTRIBUTING.md before making changes. Pull requests are automatically checked with a production build. New issues receive an automated acknowledgement and then wait for maintainer review.

### Tech stack
- React 18 + TypeScript
- Vite 6
- Three.js WebGL scene for the explorable headquarters\n- Responsive CSS and reduced-motion support
- Browser localStorage for this first preview
- GitHub Actions + GitHub Pages

<div align="center">
**Created by c00lkidd · AI-assisted collaboration**
<sub>Independent community project. Not affiliated with Apple, Google, Microsoft, or the Linux Foundation.</sub>
</div>
