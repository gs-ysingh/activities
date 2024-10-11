import { useQuery, gql } from '@apollo/client';

// GraphQL query to fetch all activities
export const GET_ACTIVITIES = gql`
  query {
    activities {
      id
      title
      price
      rating
      specialOffer
      currency
    }
  }
`;

// GraphQL query to search activities
export const SEARCH_ACTIVITIES = gql`
  query SearchActivities($keyword: String!) {
    searchActivities(keyword: $keyword) {
      id
      title
      price
      rating
      specialOffer
      currency
    }
  }
`;

// Component for displaying activities in a grid
const ActivityList = ({ keyword }) => {
  const { loading, error, data } = useQuery(GET_ACTIVITIES);
  const { loading: searchLoading, error: searchError, data: searchData } = useQuery(keyword ? SEARCH_ACTIVITIES : GET_ACTIVITIES, {
    variables: { keyword },
    skip: !keyword,
  });

  if (loading || searchLoading) return <p>Loading...</p>;
  if (error) return <p>Error: {error.message}</p>;
  if (searchError) return <p>Error: {searchError.message}</p>;

  const activities = keyword ? searchData.searchActivities : data.activities;

  return (
    <div className="grid-container">
      {activities.length === 0 && <p>No activities found</p>}
      {activities.map(activity => (
        <div key={activity.id} className="grid-item">
          <img
            src={`https://picsum.photos/400/300?random=${activity.id}`} // Ensures a different image for each activity
            alt={activity.title}
            className="activity-image"
          />
          <h3>{activity.title}</h3>
          <p>Price: {activity.price} {activity.currency}</p>
          <p>Rating: {activity.rating}</p>
          <p>Special Offer: {activity.specialOffer ? 'Yes' : 'No'}</p>
        </div>
      ))}
    </div>
  );
};

export default ActivityList;