# Instrucciones de Configuración

## Paso 1: Instalar dependencias

```bash
npm install
```

## Paso 2: Configurar variables de entorno

Crea un archivo `.env.local` en la raíz del proyecto con el siguiente contenido:

```env
# Firebase Configuration
NEXT_PUBLIC_FIREBASE_API_KEY=tu_api_key_aqui
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=tu_proyecto.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=tu_proyecto_id
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=tu_proyecto.appspot.com
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=tu_sender_id
NEXT_PUBLIC_FIREBASE_APP_ID=tu_app_id

# imgBB API Key
NEXT_PUBLIC_IMGBB_API_KEY=a4c4ad4ff9114afe3fcfc96ea294691d
```

**Nota:** Reemplaza los valores de Firebase con tus credenciales reales. La API key de imgBB ya está incluida.

## Paso 3: Configurar Firestore

1. Ve a [Firebase Console](https://console.firebase.google.com/)
2. Selecciona tu proyecto
3. Ve a **Firestore Database** → **Reglas**
4. Copia y pega el contenido del archivo `firestore.rules`
5. Si no usas autenticación, descomenta la línea `allow write: if true;` y comenta las líneas de autenticación
6. Haz clic en **Publicar**

## Paso 4: Ejecutar la aplicación

```bash
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000) en tu navegador.

## Funcionamiento

- Las imágenes se suben a **imgBB** (no a Firebase Storage)
- Las URLs de las imágenes se guardan en **Firestore**
- Cada tarjeta tiene un ID único
- Los códigos QR apuntan a `https://lucky-card.shop/cards/[id]`

