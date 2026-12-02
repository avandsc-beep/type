import { fonts, MYFONTS_URL, ACADEMY_URL, CONTACT_EMAIL } from '../lib/fonts'
import LabProvider from './components/LabProvider'
import Cursor from './components/Cursor'
import Archive from './components/Archive'
import Tester from './components/Tester'
import LetterSpecimen from './components/LetterSpecimen'
import PosterGallery from './components/PosterGallery'
import PersonalPosterGallery from './components/PersonalPosterGallery'

export default function Home() {
  return (
    <LabProvider>
      <Cursor />
      <a className="skip" href="#archive">Saltar al archivo</a>

      <header className="nav">
        <a className="brand" href="#archive" data-cursor="ARCHIVO">AVAND / TYPE</a>
        <nav aria-label="Principal">
          <a href="#archive" data-cursor="VER">ARCHIVO</a>
          <a href="#experiment" data-cursor="PROBAR">EXPERIMENTAR</a>
          <a href="#academy" data-cursor="ACADEMIA">ACADEMIA</a>
          <a href="#juegos" data-cursor="JUGAR">JUEGOS</a>
          <a href="#carteles" data-cursor="CARTELES">RESCATE</a>
          <a href="#produccion-personal" data-cursor="PRODUCCIÓN">PRODUCCIÓN</a>
          <a href="#about" data-cursor="AVAND">AVAND</a>
        </nav>
        <span className="open-tag">USO ABIERTO</span>
      </header>

      <main>
        <section id="archive" className="archive" aria-labelledby="archive-title">
          <div className="section-head">
            <span>AVAND / TYPE — ARCHIVO TIPOGRÁFICO</span>
            <span>{fonts.length + 1} FUENTES · USO ABIERTO</span>
          </div>

          <div className="archive-intro">
            <div className="archive-title">
              <span>AVAND / TYPE</span>
              <h1 id="archive-title">A<br />letra<br />suelta</h1>
            </div>
            <div className="archive-manifest">
              <p>Tipografías para explorar, compartir y llevar a nuevos proyectos.</p>
              <div className="archive-actions">
                <a href="#experiment" data-cursor="PROBAR">PROBAR TIPOGRAFÍAS ↗</a>
                <a href="#carteles" data-cursor="VER">VER PROYECTOS ↓</a>
              </div>
              <small className="hover-only">MUEVE EL CURSOR SOBRE LAS LETRAS.</small>
            </div>
          </div>

          <Archive />

          <div className="archive-statement">
            <span>APRENDER</span>
            <strong style={{ fontFamily: 'CruzSanta, sans-serif' }}>TAMBIÉN ES HACER.</strong>
          </div>

          <article className="font-card paid-card">
            <div className="card-top">
              <h3><b>{String(fonts.length + 1).padStart(3, '0')}</b> / CRUZ SANTA</h3>
              <span>LICENCIA COMERCIAL</span>
            </div>
            <div className="specimen-frame paid-specimen">
              <LetterSpecimen family="CruzSanta" text="CRUZ SANTA" size={120} tracking={-3} leading={0.8} className="paid-letter-specimen" />
            </div>
            <div className="paid-info">
              <div>
                <strong>CRUZ SANTA</strong>
                <span>2024 · por Marco Antonio Ramirez Murga · 1 estilo · desde US$ 5</span>
              </div>
              <a href={MYFONTS_URL} target="_blank" rel="noopener noreferrer" data-cursor="MYFONTS">
                COMPRAR EN MYFONTS<span className="sr-only"> (se abre en otra pestaña)</span> ↗
              </a>
            </div>
          </article>
        </section>

        <PosterGallery />
        <PersonalPosterGallery />

        <Tester />

        <section id="academy" className="academy" aria-labelledby="academy-title">
          <div className="section-head">
            <span>ACADEMIA</span>
            <span>EXPLORANDO LETRAS</span>
          </div>
          <div className="academy-grid">
            <h2 id="academy-title">EXPLORANDO<br />LETRAS.</h2>
            <div>
              <h3>¿Qué es Explorando Letras?</h3>
              <p>Es un proyecto para guardar la memoria de las letras hechas a mano que hay en la ciudad: carteles antiguos, nombres de negocios pintados a mano y avisos escritos en las paredes. Con el tiempo se van perdiendo, así que las estamos fotografiando y guardando en un archivo antes de que desaparezcan.</p>
              <h3>¿Qué podés hacer acá?</h3>
              <ol>
                <li>Mirar todo lo que ya se registró, en la galería de fotos o en el mapa.</li>
                <li>Si querés, podés sumar tus propias fotos. Para eso hace falta crear una cuenta gratis: tocá “Registrar” abajo cuando quieras empezar.</li>
              </ol>
              <a className="academy-link" href={ACADEMY_URL} target="_blank" rel="noopener noreferrer" data-cursor="EXPLORAR">
                EXPLORÁ EL ARCHIVO<span className="sr-only"> (se abre en otra pestaña)</span> ↗
              </a>
            </div>
          </div>
        </section>

        <section id="juegos" className="academy games" aria-labelledby="games-title">
          <div className="section-head">
            <span>JUEGOS TIPOGRÁFICOS</span>
            <span>OBSERVA · JUEGA · RESUELVE</span>
          </div>
          <div className="academy-grid">
            <h2 id="games-title">JUEGA<br />CON LAS<br />LETRAS.</h2>
            <div>
              <p>La tipografía también se aprende jugando. Pon a prueba tu atención, reconoce formas, encuentra relaciones y desafía tu rapidez visual con Tipomanía. ¿Cuánto puedes resolver sin equivocarte? Entra, juega y supera tu propio récord.</p>
              <a className="academy-link" href="https://tipomania.vercel.app/" target="_blank" rel="noopener noreferrer" data-cursor="JUGAR">
                ACEPTA EL RETO<span className="sr-only"> (se abre en otra pestaña)</span> ↗
              </a>
            </div>
          </div>
        </section>

        <section id="about" className="about" aria-labelledby="about-title">
          <span>AVAND</span>
          <div>
            <h2 id="about-title">TIPOGRAFÍA<br />COMO<br />MATERIA.</h2>
            <p>AVAND / TYPE reúne investigaciones, alfabetos y tipografías desarrolladas desde la práctica del diseño. Un archivo abierto para probarlas, usarlas y llevarlas más lejos.</p>
          </div>
          <a href={`mailto:${CONTACT_EMAIL}`} className="about-mail" data-cursor="ESCRIBIR">{CONTACT_EMAIL}</a>
        </section>
      </main>

      <footer className="footer">
        <span>© {new Date().getFullYear()} AVAND / TYPE</span>
        <div>
          <a href="#archive">ARCHIVO</a>
          <a href="#experiment">EXPERIMENTA</a>
          <a href={`mailto:${CONTACT_EMAIL}`}>CONTACTO</a>
        </div>
      </footer>
    </LabProvider>
  )
}
