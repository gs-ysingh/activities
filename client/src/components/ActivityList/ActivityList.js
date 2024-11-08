import { useQuery, gql } from '@apollo/client';
import { useState } from 'react';
import { Link } from 'react-router-dom';

// GraphQL query to fetch activities with an optional search parameter
export const GET_ACTIVITIES = gql`
  query activities($first: Int, $after: String, $last: Int, $before: String, $search: String!, $sortField: SortField, $sortOrder: SortOrder) {
    activities(first: $first, after: $after, last: $last, before: $before, search: $search, sortField: $sortField, sortOrder: $sortOrder) {
      edges {
        cursor
        node {
          id
          title
          price
          rating
          specialOffer
          currency
        }
      }
      pageInfo {
        endCursor
        startCursor
        hasNextPage
        hasPreviousPage
      }
    }
  }
`;

const ActivityList = ({ keyword }) => {
  const limit = 5;
  const [after, setAfter] = useState(null);
  const [before, setBefore] = useState(null);
  const [first, setFirst] = useState(5);
  const [last, setLast] = useState(null);
  const [sortField, setSortField] = useState("PRICE"); 
  const [sortOrder, setSortOrder] = useState("ASC");

  const { loading, error, data } = useQuery(GET_ACTIVITIES, {
    variables: { search: keyword, first, after, before, last, sortField, sortOrder },
  });

  if (loading) {
    return (
      <img style={{ display: 'block', margin: '0 auto', width: '100px' }} src="https://i.imgur.com/llF5iyg.gif" alt="Loading..." />
    );
  }
  
  if (error) {
    return <div style={{ textAlign: 'center' }}>Error! {error.message}</div>;
  }

  const { edges, pageInfo } = data.activities;
  const activities = edges.map(edge => edge.node);
  

  const handleNextPage = () => {
    setAfter(pageInfo.endCursor);
    setBefore(null);
    setLast(null);
    setFirst(limit);
  };

  const handlePrevPage = () => {
    setBefore(pageInfo.startCursor);
    setAfter(null);
    setFirst(null);
    setLast(limit);
  };

  return (
    <>
    <div className="sort-controls">
      <label>Sort By:</label>
      <select value={sortField} onChange={(e) => setSortField(e.target.value)}>
        <option value="PRICE">Price</option>
        <option value="RATING">Rating</option>
        <option value="TITLE">Title</option>
      </select>
      <select value={sortOrder} onChange={(e) => setSortOrder(e.target.value)}>
        <option value="ASC">Ascending</option>
        <option value="DESC">Descending</option>
      </select>
    </div>
    <div className="pagination-buttons">
        <button disabled={!data.activities.pageInfo.hasPreviousPage} onClick={handlePrevPage}>Prev Page</button>
        <button disabled={!data.activities.pageInfo.hasNextPage} onClick={handleNextPage}>Next Page</button>
    </div>
    <div className="flex-container">
      {activities.length === 0 && <div className='center'><p>No activities found</p></div>}
      {activities.map(activity => (
        <div key={activity.id} className="flex-item">
          <Link to={`/${activity.id}`}>
            <img
              src={`https://picsum.photos/400/300?random=${activity.id}`}
              alt={activity.title}
              className="activity-image"
            />
          </Link>
          <h3>{activity.title}</h3>
          <p>Price: {activity.price} {activity.currency}</p>
          <p>Rating: {activity.rating}</p>
          <p>Special Offer: {activity.specialOffer ? 'Yes' : 'No'}</p>
        </div>
      ))}
    </div>
    </>
  );
};

export default ActivityList;
