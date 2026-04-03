# react-kord

Keyboard shortcuts for React with zero runtime dependencies besides React.

Atajos de teclado para React con cero dependencias runtime adicionales a React.

## Table of Contents / Tabla de Contenido

- [Overview / Resumen](#overview--resumen)
- [Installation / Instalacion](#installation--instalacion)
- [Quick Start / Inicio Rapido](#quick-start--inicio-rapido)
- [API](#api)
- [Shortcut Syntax / Sintaxis de Atajos](#shortcut-syntax--sintaxis-de-atajos)
- [Recipes / Ejemplos Practicos](#recipes--ejemplos-practicos)
- [TypeScript Types](#typescript-types)
- [Development / Desarrollo](#development--desarrollo)

## Overview / Resumen

EN:
- Works with single and multiple shortcuts.
- Supports runtime conditions (`enabled`, `when`), `preventDefault`, and scoped targets.
- Includes optional provider + map API to build shortcut help UIs.

ES:
- Funciona con atajos individuales y multiples.
- Soporta condiciones en tiempo real (`enabled`, `when`), `preventDefault` y targets especificos.
- Incluye Provider + mapa para construir modales de ayuda de atajos.

## Installation / Instalacion

```bash
npm install react-kord
```

Peer dependencies required / Dependencias peer requeridas:

- `react` `^19.0.0`
- `react-dom` `^19.0.0`

## Quick Start / Inicio Rapido

```tsx
import { useShortcut } from "react-kord";

export function SearchShortcut() {
  useShortcut("ctrl+k", () => {
    console.log("Open command palette / Abrir paleta de comandos");
  });

  return <div>Press Ctrl+K / Presiona Ctrl+K</div>;
}
```

## API

### `useShortcut(keys, handler, options?)`

EN: Registers one keyboard shortcut.

ES: Registra un atajo de teclado.

```tsx
import { useShortcut } from "react-kord";

useShortcut("ctrl+shift+p", (event) => {
  console.log(event.key);
});
```

Options / Opciones:

- `enabled?: boolean` (default: `true`)
- `preventDefault?: boolean` (default: `true`)
- `target?: RefObject<HTMLElement | null>` (default: `window`)
- `description?: string` (used by `useShortcutMap` / usado por `useShortcutMap`)
- `when?: () => boolean` (runtime guard / condicion en runtime)

### `useShortcuts(entries)`

EN: Registers multiple shortcuts with one internal listener.

ES: Registra multiples atajos usando un listener interno consolidado.

```tsx
import { useShortcuts } from "react-kord";

useShortcuts([
  { keys: "ctrl+k", handler: () => console.log("Search / Buscar") },
  { keys: "ctrl+j", handler: () => console.log("Panel") },
]);
```

### `ShortcutProvider` + `useShortcutMap()`

EN: Optional context to register described shortcuts and read them as a list.

ES: Contexto opcional para registrar atajos con descripcion y consultarlos como lista.

```tsx
import {
  ShortcutProvider,
  useShortcut,
  useShortcutMap,
} from "react-kord";

function ShortcutHelp() {
  const shortcuts = useShortcutMap();

  useShortcut("?", () => {
    // open/close help modal
  }, {
    description: "Toggle shortcut help / Mostrar ayuda de atajos",
  });

  return (
    <ul>
      {shortcuts.map((item) => (
        <li key={`${item.keys}-${item.description}`}>
          {item.keys}: {item.description}
        </li>
      ))}
    </ul>
  );
}

export function App() {
  return (
    <ShortcutProvider>
      <ShortcutHelp />
    </ShortcutProvider>
  );
}
```

## Shortcut Syntax / Sintaxis de Atajos

- Separator / Separador: `+`
- Modifiers / Modificadores: `ctrl`, `shift`, `alt`, `meta`
- Meta aliases / Alias de meta: `cmd`, `command`, `win`
- Case-insensitive / No distingue mayusculas: `Ctrl+K` = `ctrl+k`

Valid examples / Ejemplos validos:

- `ctrl+k`
- `ctrl+shift+z`
- `meta+k`
- `cmd+k`
- `escape`
- `?`

## Recipes / Ejemplos Practicos

### Disable shortcut dynamically / Deshabilitar dinamicamente

```tsx
useShortcut("ctrl+k", openSearch, {
  enabled: isEnabled,
});
```

### Conditional execution / Ejecucion condicional

```tsx
useShortcut("ctrl+enter", submit, {
  when: () => formIsValid,
});
```

### Scoped target / Target especifico

```tsx
const ref = useRef<HTMLDivElement>(null);

useShortcut("ctrl+k", onInsidePanel, {
  target: ref,
});
```

## TypeScript Types

Public exported types / Tipos exportados publicamente:

- `ShortcutOptions`
- `ShortcutEntry`
- `RegisteredShortcut`

Internal helpers like parser/matcher/normalizer are intentionally private.

Helpers internos como parser/matcher/normalizer son privados por diseno.

## Development / Desarrollo

```bash
npm run typecheck
npm run test
npm run build
```

Single test file / Ejecutar un test especifico:

```bash
npm run test -- src/test/useShortcut.test.tsx
```

## License / Licencia

MIT
