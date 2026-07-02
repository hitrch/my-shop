import { render } from '@testing-library/react';

import DataAccessCart from './data-access-cart';

describe('DataAccessCart', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<DataAccessCart />);
    expect(baseElement).toBeTruthy();
  });
});
