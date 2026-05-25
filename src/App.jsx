import { useState } from "react"


export default function App() {

  const sports = ["football", "basketball", "tennis", "swimming", "cycling"]

  const [sport, setSport] = useState("")

  const [name, setName] = useState("")


  let [selectedSport, setSelectedSport] = useState("")


  function addPlayer() {
    const list = players[selectedSport];
  
    for (let i = 0; i < list.length; i++) {
      if (list[i].toLowerCase() === name.toLowerCase()) {
        return; 
      }
    }
  
    setPlayers({
      ...players,
      [selectedSport]: [...players[selectedSport], name]
    });
  
    setName("");
    setSelectedSport("");
  }


  const [players, setPlayers] = useState(
    {
      football: [],
      basketball: [],
      tennis: [],
      swimming: [],
      cycling: []
    }
  )


  return (
    <>

      <div className="nav__box">

        <span className="logo">Sport</span>



        <div className="select__box">

          <select className="select__box_nav" 
          value = {selectedSport}
          onChange={(e) => setSelectedSport(e.target.value)}>
          
          <option value="" disabled hidden>
           Join your game
          </option>

            {sports.map((sport) => (
            <option value={sport} key={sport}>  
            {sport} </option>
            ))}

          </select>


        </div>


        <input
          type="text"
          className="nav__box_input"
          placeholder='Type your name'
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <button
          className="nav__box_btn"
          onClick={addPlayer}
        >
          Add Me
        </button>

      </div>



      <div className="players">

        {
          sports.map((item) => (
            <div key={item}>

        <div className="players__box">
        {item}

        {
                players[item].map((player, index) => (

                  <p key={index}>
                   {index + 1}. {player}
                  </p>

                )
                )
              }
        </div>

             

            </div>
          ))
        }

      </div>




    </>
  )

}

