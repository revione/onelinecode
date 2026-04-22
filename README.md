# One Line Code

Una extension de VS Code que formatea el codigo seleccionado en una sola linea directamente desde el editor.

## Features

- **Formatear selecciones** en una sola linea con un comando
- **Menu contextual** cuando hay codigo seleccionado
- **Shortcut incluido** para formatear sin abrir menus
- **Soporte para multiples selecciones** en el mismo editor
- **Colapso configurable de espacios** para limpiar tabs y espacios repetidos
- **Trim configurable** para quitar espacios al inicio y al final
- **Compatible con cualquier lenguaje** porque trabaja sobre texto seleccionado

## Uso

1. Selecciona codigo en el editor.
2. Ejecuta `One Line Code: Formatear seleccion en una linea` desde la paleta de comandos.
3. Tambien puedes usar el menu contextual del editor cuando haya texto seleccionado.
4. O usa el shortcut:
   - Windows/Linux: `Ctrl+Alt+1`
   - macOS: `Cmd+Alt+1`

## Menu contextual

Cuando tengas codigo seleccionado, haz click derecho en el editor y elige:

```text
One Line Code: Formatear seleccion en una linea
```

La opcion aparece solo cuando existe una seleccion activa en el editor.

## Shortcut

La extension incluye estos shortcuts por defecto:

```text
Windows/Linux: Ctrl+Alt+1
macOS: Cmd+Alt+1
```

Para cambiarlo:

1. Abre la paleta de comandos.
2. Ejecuta `Preferences: Open Keyboard Shortcuts`.
3. Busca `One Line Code`.
4. Cambia el atajo del comando `One Line Code: Formatear seleccion en una linea`.

Ejemplo:

```ts
const user = {
  name: "Ada",
  active: true
};
```

Se convierte en:

```ts
const user = { name: "Ada", active: true };
```

## Instalacion

### Quick Install

**VSCodium:**

```bash
echo "Downloading..." && curl -#L https://github.com/revione/onelinecode/raw/main/onelinecode-0.0.1.vsix -o /tmp/onelinecode.vsix && echo "Installing..." && codium --install-extension /tmp/onelinecode.vsix > /dev/null 2>&1 && rm -f /tmp/onelinecode.vsix && echo "Done!"
```

**VSCode:**

```bash
echo "Downloading..." && curl -#L https://github.com/revione/onelinecode/raw/main/onelinecode-0.0.1.vsix -o /tmp/onelinecode.vsix && echo "Installing..." && code --install-extension /tmp/onelinecode.vsix > /dev/null 2>&1 && rm -f /tmp/onelinecode.vsix && echo "Done!"
```

### Manual Install

1. Descarga el archivo `.vsix` mas reciente.
2. Abre VSCode o VSCodium.
3. Presiona `Ctrl+Shift+P` o `Cmd+Shift+P` en macOS.
4. Escribe `Install from VSIX`.
5. Selecciona el archivo descargado.

## Generate VSIX

Para generar un paquete local `.vsix` para instalacion o distribucion:

```bash
pnpm install
pnpm run package
```

El archivo generado quedara en la raiz del proyecto con un nombre como:

```bash
onelinecode-0.0.1.vsix
```

## Configuracion

Configura la extension desde los settings de VS Code:

```json
{
  // Colapsa espacios y tabs repetidos despues de quitar saltos de linea
  "onelinecode.collapseWhitespace": true,

  // Quita espacios al inicio y al final del texto seleccionado
  "onelinecode.trimSelection": true
}
```

## Requirements

- VSCode 1.90.0 o superior
- Node.js 18.0.0 o superior para desarrollo
- pnpm 10.33.0 o superior para instalar dependencias y generar el paquete

## Supported Languages

Funciona con cualquier lenguaje o archivo de texto porque la extension transforma el texto seleccionado. Algunos usos comunes:

- TypeScript (`.ts`, `.tsx`)
- JavaScript (`.js`, `.jsx`)
- JSON
- HTML
- CSS
- Markdown
- SQL

## Desarrollo

```sh
pnpm install
pnpm run compile
pnpm test
```

Para probar la extension en modo desarrollo:

1. Abre este folder en VS Code o VSCodium.
2. Ejecuta `pnpm install`.
3. Presiona `F5`.
4. En la ventana nueva, selecciona codigo y ejecuta `One Line Code: Formatear seleccion en una linea`.

## License

Este proyecto usa la licencia MIT. Revisa [LICENSE](LICENSE) para mas detalles.
