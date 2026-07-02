import { render } from '@testing-library/react';

import ReactFeatureProductDetail from './react-feature-product-detail';

describe('ReactFeatureProductDetail', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<ReactFeatureProductDetail />);
    expect(baseElement).toBeTruthy();
  });
});
