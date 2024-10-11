import React from 'react';
import { render, screen, waitFor } from '@testing-library/react';
import { MockedProvider } from '@apollo/client/testing';
import ActivityList, { GET_ACTIVITIES } from './components/ActivityList'; 

const mocks = [
  {
    request: {
      query: GET_ACTIVITIES,
    },
    result: {
      data: {
        activities: [
          {
            id: '1',
            title: 'Activity One',
            price: 100,
            rating: 4.5,
            specialOffer: true,
            currency: '$',
          },
          {
            id: '2',
            title: 'Activity Two',
            price: 200,
            rating: 4.0,
            specialOffer: false,
            currency: '$',
          },
        ],
      },
    },
  },
];

describe('ActivityList Component', () => {
  test('renders loading state', async () => {
    render(
      <MockedProvider mocks={[]} addTypename={false}>
        <ActivityList />
      </MockedProvider>
    );

    expect(screen.getByText(/loading/i)).toBeInTheDocument();
  });

  test('renders activities', async () => {
    render(
      <MockedProvider mocks={mocks} addTypename={false}>
        <ActivityList />
      </MockedProvider>
    );

    // Wait for the activities to be rendered
    await waitFor(() => {
      const activityOne = screen.getByText('Activity One');
      expect(activityOne).toBeInTheDocument();
    });
  });

  test('renders error message', async () => {
    const errorMocks = [
      {
        request: {
          query: GET_ACTIVITIES,
        },
        error: new Error('An error occurred'),
      },
    ];

    render(
      <MockedProvider mocks={errorMocks} addTypename={false}>
        <ActivityList />
      </MockedProvider>
    );

    // Wait for the error message to be rendered
    const errorMessage = await screen.findByText(/error: an error occurred/i);
    expect(errorMessage).toBeInTheDocument();
  });
});
