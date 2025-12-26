# Configuración de Reglas de Seguridad en Firebase

## Reglas de Firestore Database

1. Ve a [Firebase Console](https://console.firebase.google.com/)
2. Selecciona tu proyecto
3. Ve a **Firestore Database** → **Reglas**
4. Copia y pega el contenido del archivo `firestore.rules`

### Opciones de Seguridad:

**Opción 1 (Recomendada para producción con autenticación):**
- Lectura pública: ✅ Cualquiera puede leer las tarjetas
- Escritura: 🔒 Solo usuarios autenticados pueden crear/editar/eliminar

**Opción 2 (Solo para desarrollo/testing):**
- Lectura pública: ✅ Cualquiera puede leer
- Escritura pública: ✅ Cualquiera puede escribir (sin autenticación)

Para usar la Opción 2, en `firestore.rules`:
- Comenta las líneas que dicen `allow create, update: if request.auth != null;`
- Descomenta la línea que dice `allow write: if true;`

## Reglas de Firebase Storage

1. Ve a **Storage** → **Reglas**
2. Copia y pega el contenido del archivo `storage.rules`

### Opciones de Seguridad:

**Opción 1 (Recomendada para producción con autenticación):**
- Lectura pública: ✅ Cualquiera puede ver las imágenes
- Escritura: 🔒 Solo usuarios autenticados pueden subir imágenes

**Opción 2 (Solo para desarrollo/testing):**
- Lectura pública: ✅ Cualquiera puede ver
- Escritura pública: ✅ Cualquiera puede subir (sin autenticación)

Para usar la Opción 2, en `storage.rules`:
- Comenta la línea que dice `allow write: if request.auth != null;`
- Descomenta la línea que dice `allow write: if true;`

## ⚠️ Advertencia Importante

Si usas la **Opción 2** (escritura pública), cualquier persona podrá:
- Crear tarjetas en tu base de datos
- Subir imágenes a tu Storage
- Consumir tu cuota de Firebase

**Solo úsala para desarrollo o si realmente necesitas escritura pública.**

## Estructura de Datos

Las tarjetas se guardan en Firestore con esta estructura:
```
cards/{cardId}
  - id: string
  - imageUrl: string (URL de la imagen en imgBB)
  - qrImageUrl: string (URL del QR en imgBB)
  - qrUrl: string (URL del enlace: lucky-card.shop/cards/{id})
  - createdAt: timestamp
```

**Nota:** Las imágenes se almacenan en imgBB, no en Firebase Storage. Solo las URLs se guardan en Firestore.

