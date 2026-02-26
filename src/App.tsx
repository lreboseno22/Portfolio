import './App.css'
import { MainLayout } from '@/components/layout/MainLayout/MainLayout'
import { Title } from './components/core/Title/title'

function App() {

  return (
    <MainLayout>
      <section>
        <Title variant='orange'>Liam Reboseno</Title>
        <p>Short Summary</p>
      </section>
    </MainLayout>
  )
}

export default App
