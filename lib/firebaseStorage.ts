export async function uploadImageToImgBB(file: File): Promise<string> {
  const apiKey = "a4c4ad4ff9114afe3fcfc96ea294691d";
  
  if (!apiKey) {
    throw new Error('IMGBB_API_KEY no está configurada en las variables de entorno');
  }

  // Subir a imgBB usando FormData
  const formData = new FormData();
  formData.append('image', file);

  // Enviar la API key como query parameter
  const url = `https://api.imgbb.com/1/upload?key=${apiKey}`;

  const response = await fetch(url, {
    method: 'POST',
    body: formData,
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(`Error al subir imagen a imgBB: ${errorData.error?.message || response.statusText}`);
  }

  const data = await response.json();
  
  if (!data.success || !data.data?.url) {
    throw new Error('Error al obtener la URL de la imagen desde imgBB');
  }

  return data.data.url;
}

