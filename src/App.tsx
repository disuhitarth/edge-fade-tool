import { Toaster } from 'sonner'
import { ImageEditor } from './components/ImageEditor'

function App() {
  return (
    <>
      <ImageEditor />
      <Toaster
        position="top-right"
        toastOptions={{
          style: {
            background: 'hsl(240 10% 8%)',
            border: '1px solid hsl(240 4% 16%)',
            color: 'hsl(0 0% 98%)',
          },
        }}
      />
    </>
  )
}

export default App
