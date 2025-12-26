'use client';

import { useState, useRef } from 'react';
import { uploadImageToImgBB } from '@/lib/firebaseStorage';
import { saveCardToFirestore } from '@/lib/firestore';
import { generateCardId, generateQRCode, dataURLtoBlob } from '@/lib/qrGenerator';
import styles from './page.module.css';

export default function Home() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [qrImage, setQrImage] = useState<string | null>(null);
  const [cardId, setCardId] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [stream, setStream] = useState<MediaStream | null>(null);

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setSelectedImage(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const startCamera = async () => {
    try {
      const mediaStream = await navigator.mediaDevices.getUserMedia({ video: true });
      setStream(mediaStream);
      if (videoRef.current) {
        videoRef.current.srcObject = mediaStream;
      }
    } catch (err) {
      setError('Error al acceder a la cámara');
      console.error(err);
    }
  };

  const stopCamera = () => {
    if (stream) {
      stream.getTracks().forEach(track => track.stop());
      setStream(null);
    }
    if (videoRef.current) {
      videoRef.current.srcObject = null;
    }
  };

  const capturePhoto = () => {
    if (videoRef.current && canvasRef.current) {
      const canvas = canvasRef.current;
      const video = videoRef.current;
      canvas.width = video.videoWidth;
      canvas.height = video.videoHeight;
      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.drawImage(video, 0, 0);
        const dataURL = canvas.toDataURL('image/png');
        setSelectedImage(dataURL);
        stopCamera();
      }
    }
  };

  const generateCard = async () => {
    if (!selectedImage) {
      setError('Por favor selecciona o toma una foto primero');
      return;
    }

    setLoading(true);
    setError(null);
    setSuccess(false);

    try {
      // Generar ID único para la tarjeta
      const id = generateCardId();
      setCardId(id);

      // URL del QR
      const qrUrl = `https://lucky-card.shop/cards/${id}`;

      // Generar código QR
      const qrDataUrl = await generateQRCode(qrUrl);
      setQrImage(qrDataUrl);

      // Convertir imagen seleccionada a Blob
      const imageBlob = dataURLtoBlob(selectedImage);
      const imageFile = new File([imageBlob], `card-image-${id}.png`, { type: 'image/png' });

      // Convertir QR a Blob
      const qrBlob = dataURLtoBlob(qrDataUrl);
      const qrFile = new File([qrBlob], `qr-${id}.png`, { type: 'image/png' });

      // Subir imagen a imgBB
      const imageUrl = await uploadImageToImgBB(imageFile);

      // Subir QR a imgBB
      const qrImageUrl = await uploadImageToImgBB(qrFile);

      // Guardar en Firestore
      await saveCardToFirestore({
        id,
        imageUrl,
        qrImageUrl,
        qrUrl,
        createdAt: new Date(),
      });

      setSuccess(true);
    } catch (err) {
      setError('Error al generar la tarjeta: ' + (err instanceof Error ? err.message : 'Error desconocido'));
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const resetForm = () => {
    setSelectedImage(null);
    setQrImage(null);
    setCardId(null);
    setError(null);
    setSuccess(false);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  return (
    <main className={styles.main}>
      <div className={styles.container}>
        <h1 className={styles.title}>Generador de Tarjetas QR</h1>

        <div className={styles.uploadSection}>
          <div className={styles.imagePreview}>
            {selectedImage ? (
              <img src={selectedImage} alt="Preview" className={styles.previewImage} />
            ) : (
              <div className={styles.placeholder}>No hay imagen seleccionada</div>
            )}
          </div>

          <div className={styles.controls}>
            <input
              type="file"
              accept="image/*"
              onChange={handleFileSelect}
              ref={fileInputRef}
              className={styles.fileInput}
              id="file-input"
            />
            <label htmlFor="file-input" className={styles.button}>
              📁 Adjuntar Foto
            </label>

            {!stream ? (
              <button onClick={startCamera} className={styles.button}>
                📷 Tomar Foto
              </button>
            ) : (
              <>
                <div className={styles.cameraContainer}>
                  <video ref={videoRef} autoPlay playsInline className={styles.video} />
                  <canvas ref={canvasRef} style={{ display: 'none' }} />
                </div>
                <button onClick={capturePhoto} className={styles.button}>
                  📸 Capturar
                </button>
                <button onClick={stopCamera} className={styles.buttonSecondary}>
                  ❌ Cancelar
                </button>
              </>
            )}

            {selectedImage && (
              <button onClick={generateCard} disabled={loading} className={styles.buttonPrimary}>
                {loading ? 'Generando...' : '✨ Generar QR'}
              </button>
            )}
          </div>
        </div>

        {error && (
          <div className={styles.error}>
            {error}
          </div>
        )}

        {success && qrImage && cardId && (
          <div className={styles.resultSection}>
            <h2 className={styles.resultTitle}>¡Tarjeta generada exitosamente!</h2>
            <div className={styles.resultInfo}>
              <p><strong>ID de la tarjeta:</strong> {cardId}</p>
              <p><strong>URL del QR:</strong> https://lucky-card.shop/cards/{cardId}</p>
            </div>
            <div className={styles.qrPreview}>
              <h3>Código QR:</h3>
              <img src={qrImage} alt="QR Code" className={styles.qrImage} />
            </div>
            <button onClick={resetForm} className={styles.button}>
              🆕 Generar Nueva Tarjeta
            </button>
          </div>
        )}
      </div>
    </main>
  );
}

