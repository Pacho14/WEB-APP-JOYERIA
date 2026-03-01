# AURUM — Jewelry Premium App
### Web App 3D + AR para Joyería de Alta Gama

> Stack: React + Vite + TypeScript + React Three Fiber + MediaPipe Hands + Zustand + TailwindCSS

---

## ⚡ Inicio Rápido

```bash
# 1. Instalar dependencias
npm install

# 2. Iniciar servidor de desarrollo
npm run dev

# 3. Abrir en navegador
# Desktop: http://localhost:3000
# Mobile: http://<tu-ip-local>:3000
```

---

## 🏗 Arquitectura

```
src/
├── components/
│   ├── 3d/
│   │   ├── RingViewer3D.tsx     ← Viewer Three.js con React Three Fiber
│   │   ├── CustomizerPanel.tsx  ← Panel de personalización en tiempo real
│   │   └── RingCatalog.tsx      ← Repositorio y selector de anillos
│   ├── ar/
│   │   └── ARViewer.tsx         ← Cámara + MediaPipe Hands + canvas overlay
│   └── ui/
│       └── Header.tsx           ← Navegación principal
│
├── hooks/
│   ├── usePrice.ts              ← Precio reactivo desde Zustand
│   ├── useDevice.ts             ← Detección de dispositivo / WebXR
│   └── useMediaPipeHands.ts     ← Finger tracking con MediaPipe
│
├── store/
│   ├── customizationStore.ts   ← Estado global de personalización (Zustand)
│   ├── arStore.ts              ← Estado global de AR
│   └── uiStore.ts              ← Estado de UI / paneles
│
├── utils/
│   ├── catalog.ts              ← Datos de materiales, piedras y anillos
│   ├── pricing.ts              ← Motor de precios (puro, sin side effects)
│   └── device.ts               ← Utils: cámara, WebXR, descarga, share
│
├── types/
│   └── index.ts                ← Tipos TypeScript globales
│
└── assets/
    └── models/                 ← Coloca aquí tus archivos .glb / .gltf
```

---

## 💍 Agregar Modelos 3D

1. Coloca tu archivo `.glb` o `.gltf` en `/public/models/`
2. Regístralo en `src/utils/catalog.ts` dentro del array `RING_CATALOG`:

```ts
{
  id: 'mi-anillo-01',
  name: 'Nombre del Anillo',
  collection: 'Mi Colección',
  type: 'solitario',           // solitario | eternidad | vintage | pavé | alianza | cocktail
  baseWeightGrams: 4.5,
  modelPath: '/models/mi-anillo.glb',
  previewImage: '/previews/mi-anillo.jpg',  // opcional
  availableMaterials: ['oro_amarillo_18k', 'oro_blanco_18k'],
  availableStones: ['diamante', 'rubi'],
}
```

3. El viewer lo cargará automáticamente con materiales PBR aplicados.

---

## 💰 Sistema de Precios

Lógica en `src/utils/pricing.ts`:

```
precio = (peso × valor_material/g) + valor_piedra + manufactura + margen
```

Para ajustar precios de materiales o piedras, edita `src/utils/catalog.ts`:

```ts
// Precio por gramo de cada metal:
MATERIALS['oro_amarillo_18k'].pricePerGram = 62.0

// Precio base por piedra:
STONES['diamante'].price = 900
```

---

## 📱 Experiencia AR

La experiencia AR se activa **solo en dispositivos móviles**.

Requiere:
- Cámara trasera (`facingMode: 'environment'`)
- Soporte WebRTC (`navigator.mediaDevices`)
- Conexión HTTPS (en producción) o localhost (desarrollo)

**Flujo técnico:**
1. Usuario presiona "Activar AR"
2. Se solicitan permisos de cámara
3. Se inicia `MediaPipe Hands` para finger tracking
4. Se detectan landmarks del dedo anular (puntos 13 y 14)
5. Se dibuja el anillo en canvas overlay sobre el video
6. Usuario puede capturar, descargar o compartir la imagen

---

## 🎨 Identidad Visual

| Token | Valor |
|-------|-------|
| Primary (borgoña) | `#8C1C1C` |
| Accent (oro) | `#D9A404` |
| Background | `#FFFFFF` |
| Cream | `#FAF8F4` |
| Muted | `#6B6B6B` |
| Border | `#E8E4DE` |

---

## 🚀 Build para Producción

```bash
npm run build
npm run preview
```

**Notas para producción:**
- Servidor HTTPS requerido para WebXR y cámara
- Habilitar CORS para modelos 3D externos
- CDN recomendado para archivos `.glb` (alto peso)
- Añadir service worker para cache offline de modelos

---

## 🔮 Roadmap / Extensiones

- [ ] Integración WebXR nativo (`immersive-ar` session)
- [ ] Backend API para precios en tiempo real (spot price de metales)
- [ ] Sistema de autenticación + guardado de configuraciones
- [ ] Integración e-commerce (Stripe / PayPal)
- [ ] Generación de imagen producto para catálogo
- [ ] Soporte multi-idioma (i18n)
- [ ] Modo oscuro
