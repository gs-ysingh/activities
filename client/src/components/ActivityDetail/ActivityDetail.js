import { gql, useQuery } from "@apollo/client";
import { useParams } from "react-router-dom";

export const GET_ACTIVITY = gql`
    query activity($id: Int!) {
        activity(id: $id) {
            id
            title
            price
            rating
            specialOffer
            currency
        }
    }
`;

const ActivityDetail = () => {
    const { id } = useParams();
    const { loading, error, data } = useQuery(GET_ACTIVITY, { variables: { id: parseInt(id) } });
    
    if (loading) return <p>Loading...</p>;
    if (error) return <p>Error: {error.message}</p>;

    const { title, description, price, rating, specialOffer, currency } = data.activity;

    return (
        <div className="activity-detail">
        <h2>{title}</h2>
        <img src={`https://picsum.photos/600/400?random=${id}`} alt={title} />
        <p>Description: {description}</p>
        <p>Price: {price} {currency}</p>
        <p>Rating: {rating}</p>
        <p>Special Offer: {specialOffer ? 'Yes' : 'No'}</p>
        </div>
    );
}

export default ActivityDetail;