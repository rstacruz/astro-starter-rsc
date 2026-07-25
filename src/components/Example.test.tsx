import { render } from '@testing-library/react'
import { Example } from './Example'

it('renders', () => {
  const tree = render(<Example />)
  expect(tree.getByText('Hello!')).toBeInTheDocument()
})
