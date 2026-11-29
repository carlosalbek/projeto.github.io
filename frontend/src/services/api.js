async function pedir(url, opcoes = {}) {
  let resposta
  try {
    resposta = await fetch(url, {
      ...opcoes,
      headers: opcoes.body ? { 'Content-Type': 'application/json' } : undefined,
    })
  } catch {
    throw new Error('Não foi possível falar com o servidor. Inicie o projeto com "npm run dev".')
  }
  const dados = await resposta.json().catch(() => ({}))
  if (!resposta.ok) throw new Error(dados.erro || `Erro ${resposta.status}`)
  return dados
}

export const listarFotos = (materia) => pedir(`/api/galeria?materia=${encodeURIComponent(materia)}`)
export const enviarFoto = (foto) => pedir('/api/galeria', { method: 'POST', body: JSON.stringify(foto) })
export const atualizarFoto = (id, campos) => pedir(`/api/galeria/${id}`, { method: 'PUT', body: JSON.stringify(campos) })
export const excluirFoto = (id) => pedir(`/api/galeria/${id}`, { method: 'DELETE' })

export function prepararImagem(arquivo, maxLado = 1600, qualidade = 0.86) {
  return new Promise((resolve, reject) => {
    if (!arquivo.type.startsWith('image/')) return reject(new Error(`"${arquivo.name}" não é uma imagem.`))
    const url = URL.createObjectURL(arquivo)
    const img = new Image()
    img.onload = () => {
      const escala = Math.min(1, maxLado / Math.max(img.naturalWidth, img.naturalHeight))
      const canvas = document.createElement('canvas')
      canvas.width = Math.round(img.naturalWidth * escala)
      canvas.height = Math.round(img.naturalHeight * escala)
      const ctx = canvas.getContext('2d')
      ctx.fillStyle = '#fff'
      ctx.fillRect(0, 0, canvas.width, canvas.height)
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height)
      URL.revokeObjectURL(url)
      resolve(canvas.toDataURL('image/jpeg', qualidade))
    }
    img.onerror = () => {
      URL.revokeObjectURL(url)
      reject(new Error(`Não foi possível abrir "${arquivo.name}". Use JPG, PNG ou WEBP.`))
    }
    img.src = url
  })
}
