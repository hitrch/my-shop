import { render } from '@testing-library/react';

import DataAccessProducts from './data-access-products';

describe('DataAccessProducts', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<DataAccessProducts />);
    expect(baseElement).toBeTruthy();
  });
});
