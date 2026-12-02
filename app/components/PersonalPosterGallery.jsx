const posters = Array.from({ length: 10 }, (_, index) => {
  const file = String(index + 1).padStart(2, '0')
  return {
    src: `/projects/produccion-personal/cartel-${file}.webp`,
    title: `Cartel ${String(index + 1).padStart(2, '0')}`,
    alt: `Cartel de producción personal, pieza ${index + 1}`,
  }
})

export default function PersonalPosterGallery() {
  return (
    <section id="produccion-personal" className="poster-gallery personal-gallery" aria-labelledby="personal-posters-title">
      <div className="section-head">
        <span>PRODUCCIÓN PERSONAL</span>
        <span>10 CARTELES</span>
      </div>
      <div className="poster-gallery-intro">
        <h2 id="personal-posters-title">PRODUCCIÓN<br />PERSONAL.</h2>
        <p>Una selección de carteles y exploraciones gráficas desarrolladas desde la práctica personal.</p>
      </div>
      <div className="poster-grid">
        {posters.map((poster, index) => (
          <a className="poster-item" href={poster.src} target="_blank" rel="noopener noreferrer" key={poster.src} aria-label={`${poster.title}: abrir cartel en tamaño completo`}>
            <img src={poster.src} alt={poster.alt} loading={index < 4 ? 'eager' : 'lazy'} />
            <span>{poster.title}</span>
          </a>
        ))}
      </div>
    </section>
  )
}
