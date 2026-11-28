import Background from './Components/Background.jsx'

function App() {

  const mainStyle = { boxSizing: 'border-box', display: 'grid', height: '100dvh', padding: '2rem', placeItems: 'center', overflow: 'clip' }
  return (
    <main style={mainStyle}>
      <Background>
      </Background>
    </main>
  )
}

export default App
