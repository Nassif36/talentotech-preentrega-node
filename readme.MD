# FakeStore CLI

Una herramienta CLI sencilla para interactuar con la [FakeStore API](https://fakestoreapi.com/) usando Node.js.

## Requisitos

- Node.js v14+ (Si usas Node.js < 18, instala `node-fetch` con `npm install node-fetch`)
- Conexión a Internet

## Instalación

1. Clona este repositorio o copia los archivos en tu carpeta de proyecto.
2. Instala las dependencias (si es necesario):

   ```
   npm install
   ```

## Uso

Todos los comandos se ejecutan usando:

```
npm run start <MÉTODO> <RECURSO> [argumentos]
```

### GET todos los productos

```
npm run start GET products
```

### GET un producto por ID

```
npm run start GET products/<productId>
```

**Ejemplo:**
```
npm run start GET products/15
```

### POST (crear) un nuevo producto

```
npm run start POST products <título> <precio> <categoría>
```

**Ejemplo:**
```
npm run start POST products "Remera T-Rex" 300 remeras
```

### PUT (actualizar) un producto

```
npm run start PUT products/<productId> <título> <precio> <categoría>
```

**Ejemplo:**
```
npm run start PUT products/7 "Nuevo Título" 123 nuevaCategoria
```

### DELETE un producto

```
npm run start DELETE products/<productId>
```

**Ejemplo:**
```
npm run start DELETE products/7
```

## Notas

- Todas las respuestas se muestran por consola.
- Para POST y PUT, si el título o la categoría tienen espacios, usa comillas.
- La FakeStore API es pública y de prueba; los cambios no son persistentes.

---# talentotech-preentrega-node
