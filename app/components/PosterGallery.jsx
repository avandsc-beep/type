const posters = Array.from({ length: 14 }, (_, index) => {
  const file = String(index + 3).padStart(2, '0')
  return {
    src: `/projects/rescate-tipografico/cartel-${file}.jpg`,
    title: `Cartel ${String(index + 1).padStart(2, '0')}`,
    alt: `Cartel de la exposición Rescate Tipográfico, pieza ${index + 1}`,
  }
})

export default function PosterGallery() {
  return (
    <section id="carteles" className="poster-gallery" aria-labelledby="posters-title">
      <div className="section-head">
        <span>RESCATE TIPOGRÁFICO</span>
        <span>14 CARTELES</span>
      </div>
      <div className="poster-gallery-intro">
        <h2 id="posters-title">RESCATE<br />TIPOGRÁFICO.</h2>
        <p>Una colección de exploraciones y rescates tipográficos.</p>
      </div>
      <div className="poster-grid">
        {posters.map((poster, index) => (
          <a className="poster-item" href={poster.src} target="_blank" rel="noopener noreferrer" key={poster.src} aria-label={`${poster.title}: abrir cartel en tamaño completo`}>
            <img src={poster.src} alt={poster.alt} loading={index < 4 ? 'eager' : 'lazy'} />
            <span>{poster.title}</span>
          </a>
        ))}
      </div>
      <div className="poster-download">
        <span>SELECCIÓN COMPLETA</span>
        <a href="/seleccionados.pdf" target="_blank" rel="noopener noreferrer">VER / DESCARGAR PDF ↗</a>
      </div>
    </section>
  )
}
