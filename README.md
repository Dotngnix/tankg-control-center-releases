# Tank-G Control Center — descargas

Editor de presets para la pedalera **M-VAVE Tank-G** en **Windows, Linux y Android** (teléfono y
tablet), por **USB** o, en la Tank-G v2, por **Bluetooth**. Este repositorio solo contiene los
instaladores: las apps se actualizan solas desde aquí.

**[Descargar la última versión](https://github.com/Dotngnix/tankg-control-center-releases/releases/latest)**

<p align="center">
  <img src="img/desktop-main.png" width="520" alt="Ventana principal en el escritorio">
  <br>
  <img src="img/android-pedal.png" width="300" alt="La app en Android: pedalera virtual">
</p>

| Sistema | Archivo |
|---|---|
| Windows 10/11 | `TankG-windows-x64.exe` — doble clic |
| Linux x86_64 | `TankG-linux-x86_64` — `chmod +x TankG-linux-x86_64 && ./TankG-linux-x86_64` |
| Debian / Ubuntu / Mint | `TankG-linux-amd64.deb` — `sudo apt install ./TankG-linux-amd64.deb` |
| Android 6+ (teléfono o tablet) | `TankG-android.apk` — USB-OTG o Bluetooth |

No necesita Python ni drivers: la Tank-G es USB-MIDI class-compliant.

## Novedades (v1.20.1)

- **«Actualizar desde el repositorio» en Biblioteca de sonidos.** Botón en escritorio y Android que
  descarga de nuevo los presets publicados y avisa cuando hay bancos nuevos en «Nuevos (en línea)».
- **IRs de gabinete recomendadas.** Nueva sección en «Capturas e IR» con IR de Celestion V30 4×12,
  Celestion G12H30 4×12 y Ampeg SVT 8×10 para bajar desde TONE3000.
- **Bancos nuevos en línea:** Orange Completa, Mesa Completa y Bajo Ampeg Completo (UltraRig, usan
  captura NAM), Guitarra Clásica Nylon y Guitarra Acústica Metal (4 sonidos cada uno, volumen
  parejo, sin captura NAM necesaria).
- **Más capturas NAM recomendadas:** Orange Rockerverb, Mesa Dual Rectifier y dos de bajo
  (Ampeg SVT-CL, SVT-VR), clasificadas por tipo (guitarra / bajo).

## Qué hace

- Lee y guarda los 36 presets con verificación, con una pedalera virtual igual al panel real.
- **Biblioteca de sonidos** sin IA: más de 150 bancos y 600 presets de bandas y estilos (Limpio,
  Rítmica, Variante y Solo por banda), más bancos para bajo, guitarra clásica, Strato y Les Paul.
- **Crear con IA**: describe el sonido y la IA arma el preset o el banco (gratis por el navegador o
  con clave de API); abre la app de Claude/ChatGPT/Gemini si la tienes.
- Backups automáticos, importar/exportar presets y bancos, escucha en vivo, nombres, color del LED.
- **Nube (Google Drive):** sincroniza presets y nombres entre dispositivos.
- Se actualiza sola en las tres plataformas.

| Escritorio: ventana principal | Escritorio: biblioteca |
|---|---|
| ![](img/desktop-main.png) | ![](img/desktop-library.png) |

| Android: pedalera | Android: biblioteca |
|---|---|
| ![](img/android-pedal.png) | ![](img/android-library.png) |

## Ver

▶ **[TankG-UltraRig-tutorial.mp4](https://github.com/Dotngnix/tankg-control-center-releases/releases/download/v1.20.1/TankG-UltraRig-tutorial.mp4)** — tutorial en video de las funciones de UltraRig.

## Comprueba cada descarga

Usa `SHA256SUMS` incluido en cada release:

```bash
sha256sum -c SHA256SUMS
```

En Android, el sistema pide confirmar cada actualización. Si ya tienes TankG instalado con una clave de firma
distinta, desinstala primero antes de instalar el nuevo APK.
