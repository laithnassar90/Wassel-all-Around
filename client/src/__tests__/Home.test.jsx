import { render, screen } from '@testing-library/react'
import Home from '../pages/Home'
import { Provider } from 'react-redux'
import store from '../store'

test('renders Wassel heading', () => {
  render(<Provider store={store}><Home /></Provider>)
  expect(screen.getByText(/Wassel — Community/i)).toBeInTheDocument()
})
