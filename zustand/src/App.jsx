import { useStore } from './store/useStore'
import './App.css'

function App() {
const  count = useStore((state) => state.count);
const increase = useStore((state) => state.increase);
const decrease= useStore((state) => state.decrease);

  return (
    <div>
        <h1>{count}</h1>
        <button onClick={increase}> + </button>
        <button onClick={decrease}> - </button>
    </div>
  )
}

export default App
