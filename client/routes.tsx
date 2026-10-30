import { createRoutesFromElements, Route } from 'react-router'
import App from './components/App'
import EditAudiobook from './components/EditAudiobook'
import Home from './components/Home'
import AddAudiobook from './components/AddAudiobook'

export default createRoutesFromElements(
  <Route path="/" element={<App />}>
    <Route index element={<Home />} />
    <Route path="audiobooks/:id" element={<EditAudiobook />} />
    <Route path="audiobooks/add" element={<AddAudiobook />} />
  </Route>,
)
