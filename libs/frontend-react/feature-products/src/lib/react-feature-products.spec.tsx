import { render } from '@testing-library/react';

import ReactFeatureProducts from './react-feature-products';

describe('ReactFeatureProducts', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<ReactFeatureProducts />);
    expect(baseElement).toBeTruthy();
  });
});
