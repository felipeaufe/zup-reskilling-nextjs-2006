jest.mock('./highlight.module.css', () => ({
  section: 'section',
  card: 'card',
  icon: 'icon',
  label: 'label',
  value: 'value',
}));

import '@testing-library/jest-dom';
import React from 'react';
import { render, screen } from '@testing-library/react';
import { Highlight } from './index';

describe('Highlight component', () => {
  it('should render list items with labels, values and icons', () => {
    const list = [
      { label: 'Preço', value: 'R$10', icon: <span>💲</span> },
      { label: 'Estoque', value: 5, icon: <svg data-testid="icon-svg" /> },
    ];

    render(<Highlight list={list} />);

    expect(screen.getByText('Preço')).toBeInTheDocument();
    expect(screen.getByText('R$10')).toBeInTheDocument();

    expect(screen.getByText('Estoque')).toBeInTheDocument();
    expect(screen.getByText('5')).toBeInTheDocument();

    expect(screen.getByText('💲')).toBeInTheDocument();
    expect(screen.getByTestId('icon-svg')).toBeInTheDocument();

    const cards = document.querySelectorAll('.card');
    expect(cards.length).toBe(2);
  });

  it('should render no cards when list is empty', () => {
    render(<Highlight list={[]} />);

    const cards = document.querySelectorAll('.card');
    expect(cards.length).toBe(0);
  });
});
