import { useState } from 'react'
import './App.css'
import ShowHeader from './components/Header'
import Filters from './components/UserFilter'
import Browse from './components/AddonBrowser'

function App() {
  const [query, setQuery] = useState("");
  const [type, setType] = useState('');

  const [hue] = useState(
          () => Math.floor(Math.random() * 360)
      );

  const [invertHue] = useState(
      () => hue * -1
  );

  return (
      <main className='app' style={{"filter":`hue-rotate(${hue}deg)`}}>

        <ShowHeader/>
        <div className='row'>
          <aside className='col-md-2'>
            <Filters query={query} setQuery={setQuery} type={type} setType={setType}/>
          </aside>
          
          <aside className='col-md-10'>
            <Browse query={query} type={type} invertHue={invertHue}/> 
          </aside>
        </div>
        
      </main>
  )
}

export default App
