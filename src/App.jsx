
import { useState } from 'react'
import './App.css'
import Interruttore from './Interruttore'

function App() {

  // CONTATORE
  const [conteggio, setConteggio] = useState(0)

  function aumenta() {
    setConteggio(conteggio + 1)
  }

  function diminuisci() {
    if (conteggio > 0) {
      setConteggio(conteggio - 1)
    }
  }

  function azzera() {
    setConteggio(0)
  }


  // LISTA DELLE ATTIVITÀ
  const tasks = [
    { id: 1, testo: "Studiare React" },
    { id: 2, testo: "Fare la spesa" },
    { id: 3, testo: "Chiamare Luca" }
  ]

  const elementi = tasks.map(t => "riga: " + t.testo)

  console.log(elementi)
  console.log("elementi prodotti:", elementi.length)


  // LISTA DELLE MATERIE
  const [materie, setMaterie] = useState([
    { id: 1, nome: "TPSIT" },
    { id: 2, nome: "Sistemi e reti" },
    { id: 3, nome: "Informatica" }
  ])

  function elimina(id) {
    const rimaste = materie.filter(m => m.id !== id)
    setMaterie(rimaste)
  }


  // VISUALIZZAZIONE
  return (
    <div className="container">

      <h1>La mia applicazione React</h1>


      {/* CONTATORE */}
      <div className="counter">

        <h2>Conteggio: {conteggio}</h2>

        <button onClick={aumenta}>+1</button>

        <button onClick={diminuisci}>-1</button>

        <button onClick={azzera}>Azzera</button>

      </div>


      {/* LISTA ATTIVITÀ */}
      <div className="tasks">

        <h2>La mia lista di attività</h2>

        <p>Ecco le cose che devo fare:</p>

        <ul>
          {tasks.map(task => (
            <li key={task.id}>
              {task.testo}
            </li>
          ))}
        </ul>

      </div>


      {/* DOMOTICA */}
      <div className="domotica">

        <h2>Casa domotica </h2>

        <Interruttore stanza="Cucina" />

        <Interruttore stanza="Salotto" />

        <Interruttore stanza="Garage" />

      </div>


      {/* LISTA MATERIE */}
      <div className="materie">

        <h2>Le mie materie</h2>

        <ul>
          {materie.map(m => (
            <li key={m.id}>
              {m.nome}

              <button onClick={() => elimina(m.id)}>
                Elimina
              </button>
            </li>
          ))}
        </ul>

        <p>Materie rimaste: {materie.length}</p>

      </div>

    </div>
  )
}

export default App
