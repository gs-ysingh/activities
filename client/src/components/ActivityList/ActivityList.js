import { useQuery, gql } from '@apollo/client';

// GraphQL query to fetch activities with an optional search parameter
export const GET_ACTIVITIES = gql`
  query activities($search: String!) {
    activities(search: $search) {
      id
      title
      price
      rating
      specialOffer
      currency
    }
  }
`;

const ActivityList = ({ keyword }) => {
  const { loading, error, data } = useQuery(GET_ACTIVITIES, {
    variables: { search: keyword },
  });

  if (loading) {
    return (
      <img style={{ display: 'block', margin: '0 auto', width: '100px' }} src="https://i.imgur.com/llF5iyg.gif" alt="Loading..." />
    );
  }
  
  if (error) {
    return <div style={{ textAlign: 'center' }}>Error! {error.message}</div>;
  }

  const activities = data.activities;

  return (
    <div className="flex-container">
      {activities.length === 0 && <div className='center'><p>No activities found</p></div>}
      {activities.map(activity => (
        <div key={activity.id} className="flex-item">
          <img
            src={`https://picsum.photos/400/300?random=${activity.id}`}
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
