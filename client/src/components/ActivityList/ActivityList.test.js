import { render, screen, waitFor } from '@testing-library/react';
import { MockedProvider } from '@apollo/client/testing';
import ActivityList, { GET_ACTIVITIES } from './ActivityList';

const errorMock = {
  request: {
    query: GET_ACTIVITIES,
    variables: { search: 'test' },
  },
  error: new Error('Something went wrong!'),
};

const noActivitiesMock = {
  request: {
    query: GET_ACTIVITIES,
    variables: { search: 'test' },
  },
  result: {
    data: {
      activities: [],
    },
  },
};

const activitiesMock = {
  request: {
    query: GET_ACTIVITIES,
    variables: { search: 'test' },
  },
  result: {
    data: {
      activities: [
        { id: '1', title: 'Activity 1', price: 100, rating: 4.5, specialOffer: true, currency: 'USD' },
        { id: '2', title: 'Activity 2', price: 50, rating: 3, specialOffer: false, currency: 'USD' },
      ],
    },
  },
};

test('renders loading state initially', () => {
  render(
    <MockedProvider mocks={[]} addTypename={false}>
      <ActivityList keyword="test" />
    </MockedProvider>
  );
  
  expect(screen.getByAltText('Loading...')).toBeInTheDocument();
});

test('renders error state when GraphQL query fails', async () => {
  render(
    <MockedProvider mocks={[errorMock]} addTypename={false}>
      <ActivityList keyword="test" />
    </MockedProvider>
  );

  await waitFor(() => {
    expect(screen.getByText('Error! Something went wrong!')).toBeInTheDocument();
  });
});

test('renders "No activities found" when no activities are returned', async () => {
  render(
    <MockedProvider mocks={[noActivitiesMock]} addTypename={false}>
      <ActivityList keyword="test" />
    </MockedProvider>
  );

  await waitFor(() => {
    expect(screen.getByText('No activities found')).toBeInTheDocument();
  });
});

test('renders list of activities correctly', async () => {
  render(
    <MockedProvider mocks={[activitiesMock]} addTypename={false}>
      <ActivityList keyword="test" />
    </MockedProvider>
  );
  
  expect(await screen.findByText('Activity 1')).toBeInTheDocument();
  expect(screen.getByText('Price: 100 USD')).toBeInTheDocument();
  expect(screen.getByText('Rating: 4.5')).toBeInTheDocument();
  expect(screen.getByText('Special Offer: Yes')).toBeInTheDocument();

  expect(await screen.findByText('Activity 2')).toBeInTheDocument();
  expect(screen.getByText('Price: 50 USD')).toBeInTheDocument();
  expect(screen.getByText('Rating: 3')).toBeInTheDocument();
  expect(screen.getByText('Special Offer: No')).toBeInTheDocument();
});
