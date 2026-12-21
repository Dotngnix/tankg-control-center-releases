# Tank-G Control Center — descargas

Editor de presets para la pedalera **M-VAVE Tank-G** en **Windows, Linux y Android** (teléfono y
tablet), por **USB** o, en la Tank-G v2, por **Bluetooth**. Este repositorio solo contiene los
instaladores: las apps se actualizan solas desde aquí.

**[Descargar la última versión](https://github.com/Dotngnix/tankg-control-center-releases/releases/latest)**

<p align="center">
  <img src="img/desktop-ultrarig.png" width="640" alt="Editor de UltraRig en el escritorio con un preset AMP EXTRA">
  <br>
  <img src="img/android-ultrarig.png" width="260" alt="Editor de UltraRig en Android">
  <img src="img/android-amp-extra-bank.png" width="260" alt="Banco AMP EXTRA · Fender en Android">
</p>

| Sistema | Archivo |
|---|---|
| Windows 10/11 | `TankG-windows-x64.exe` — doble clic |
| Linux x86_64 | `TankG-linux-x86_64` — `chmod +x TankG-linux-x86_64 && ./TankG-linux-x86_64` |
| Debian / Ubuntu / Mint | `TankG-linux-amd64.deb` — `sudo apt install ./TankG-linux-amd64.deb` |
| Android 6+ (teléfono o tablet) | `TankG-android.apk` — USB-OTG o Bluetooth |

No necesita Python ni drivers: la Tank-G es USB-MIDI class-compliant.

## Novedades (v1.22.1)

### AMP EXTRA: amplis descargables para UltraRig

Con el firmware UltraRig, la pedalera puede usar **capturas NAM** (amplis reales capturados) e **IR de
gabinete**. Ahora la app las consigue por ti:

- **Descarga automática desde TONE3000.** En «Capturas e IR», «Descargar y subir» en cada captura
  recomendada o «Descargar todas las que faltan». Se abre TONE3000 para aprobar con tu cuenta gratis;
  la app descarga, convierte al formato del pedal y sube. No guarda copia del archivo ni tu sesión.
- **Etiqueta «AMP EXTRA»** en la biblioteca: los presets que usan un ampli descargable lo dicen, muestran
  qué ampli usan y si ya está en tu pedalera. El botón **«Descargar AMP EXTRA»** baja los que le faltan
  al banco elegido; y si guardas un preset sin su ampli, la app te ofrece descargarlo.
- **Cada preset elige su ampli y su gabinete** al cargarse (antes sonaba con el que estuviera cargado).
- **Subir tus propias capturas `.nam` e IR `.wav`**, varias a la vez, con un conversor propio; también
  borrarlas.

| Escritorio: biblioteca AMP EXTRA | Escritorio: capturas e IR |
|---|---|
| ![](img/desktop-amp-extra.png) | ![](img/desktop-captures.png) |

| Android: bancos AMP EXTRA | Android: descargar capturas |
|---|---|
| ![](img/android-amp-extra.png) | ![](img/android-captures.png) |

### 15 bancos AMP EXTRA (60 presets, en línea)

Aparecen en «Nuevos (en línea)» con **«Buscar presets nuevos»**, sin actualizar la app:

- **Por marca de ampli:** Fender (Super Reverb, Tweed Bassman), Marshall (JTM-100 Plexi, Silver
  Jubilee), Mesa (Dual Rectifier), Orange (Rockerverb), Friedman (BE-100) y Ampeg (SVT-CL para bajo).
- **Por guitarra:** Strat, Les Paul, Telecaster, SG, Semihueca (ES-335), Offset (Jazzmaster/Jaguar),
  PRS, Metal 7 cuerdas y Bajo.
- Cada banco trae limpio, crunch, rítmica y solo (o ambiente, doom, fuzz en paralelo…), con efectos de
  la pedalera alrededor del ampli.

### También nuevo

- **Bancos avanzados con captura:** «Capturas · Clásicos avanzados», «Alta ganancia avanzada» y «Bajo
  SVT avanzado», con escenas y dos pedales en serie o en paralelo.
- **Guitarra clásica y acústica:** «Guitarra Clásica Nylon», «Guitarra Acústica Metal», «Clásica
  Directa» y «Acústica Directa», limpios y con modulación suave, a volumen parejo (también para el
  firmware original).
- **«Buscar presets nuevos»** en las dos bibliotecas dice qué bancos son nuevos, cuáles cambiaron y
  cuáles se retiraron.

## Qué hace

- Lee y guarda los 36 presets con verificación, con una pedalera virtual igual al panel real.
- **Biblioteca de sonidos** sin IA: más de 150 bancos y 600 presets de bandas y estilos (Limpio,
  Rítmica, Variante y Solo por banda), más bancos para bajo, guitarra clásica, Strato y Les Paul.
- **Crear con IA**: describe el sonido y la IA arma el preset o el banco (gratis por el navegador o
  con clave de API); abre la app de Claude/ChatGPT/Gemini si la tienes.
- Backups automáticos, importar/exportar presets y bancos, escucha en vivo, nombres, color del LED.
- **Nube (Google Drive):** sincroniza presets y nombres entre dispositivos.
- **Firmware UltraRig:** editor propio con la cadena de efectos en vivo, escenas, ramas en paralelo,
  botones del pedal, afinador del pedal, setlists y biblioteca de sonidos, por USB o Bluetooth.
- Afinador, metrónomo con tap tempo y setlists con modo escenario.
- Se actualiza sola en las tres plataformas.

| Escritorio: ventana principal | Escritorio: biblioteca |
|---|---|
| ![](img/desktop-main.png) | ![](img/desktop-library.png) |

| Android: pedalera | Android: biblioteca |
|---|---|
| ![](img/android-pedal.png) | ![](img/android-library.png) |

## Ver

▶ **[TankG-UltraRig-tutorial.mp4](https://github.com/Dotngnix/tankg-control-center-releases/releases/latest/download/TankG-UltraRig-tutorial.mp4)** — tutorial en video de las funciones de UltraRig.

## Comprueba cada descarga

Usa `SHA256SUMS` incluido en cada release:

```bash
sha256sum -c SHA256SUMS
```

En Android, el sistema pide confirmar cada actualización. Si ya tienes TankG instalado con una clave de firma
distinta, desinstala primero antes de instalar el nuevo APK.
