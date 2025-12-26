# Generador de Tarjetas QR

Aplicación Next.js para generar tarjetas con códigos QR que apuntan a `lucky-card.shop/cards/[id]`.

## Características

- 📷 Tomar foto con la cámara del dispositivo
- 📁 Adjuntar foto desde el dispositivo
- 🔲 Generar códigos QR únicos con IDs personalizados
- ☁️ Almacenar imágenes y QR en imgBB
- 💾 Guardar URLs de imágenes en Firestore

## Instalación

1. Instala las dependencias:
```bash
npm install
```

2. Configura Firebase:
   - Crea un proyecto en [Firebase Console](https://console.firebase.google.com/)
   - Habilita Firestore Database
   - Copia las credenciales de configuración
   - **Configura las reglas de seguridad:**
     - En Firestore Database → Reglas: Copia el contenido de `firestore.rules`
     - **Importante:** Si no usas autenticación, descomenta las líneas que permiten escritura sin autenticación (marcadas como "Opción 2")

3. Crea el archivo `.env.local` y agrega las siguientes variables:
```bash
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

## Uso

1. Inicia el servidor de desarrollo:
```bash
npm run dev
```

2. Abre [http://localhost:3000](http://localhost:3000) en tu navegador.

3. Sube o toma una foto, luego haz clic en "Generar QR".

## Estructura del Proyecto

- `app/` - Páginas y componentes de Next.js
- `lib/` - Utilidades y configuración de Firebase
- `lib/firebase.ts` - Configuración de Firebase
- `lib/firebaseStorage.ts` - Funciones para subir imágenes a imgBB
- `lib/firestore.ts` - Funciones para guardar en Firestore
- `lib/qrGenerator.ts` - Generación de códigos QR

## Tecnologías

- Next.js 14
- React 18
- TypeScript
- Firebase (Firestore)
- imgBB (Almacenamiento de imágenes)
- QRCode
- UUID

