import {useState, useEffect} from 'react';
import DisplayCard from './DisplayCard.jsx';

function Dashboard() {

    const[users, setUser] = useState(null);
    const[loading, setLoading] = useState(true);

    useEffect(() => {
        fetch('https://jsonplaceholder.typicode.com/users')
            .then(response => response.json())
            .then(data => {
                setUser(data);
                setLoading(false);
            });

    },[]);

    if (loading) {
        return <div>Loading...</div>;
    }


    return (
        <div>
            {users && users.map(user => (
              <DisplayCard
                key={user.id}
                name={user.name}
                email={user.email}
                companyname={user.company.name}
                website={user.website}
              />
            ))}
        </div>
    );
}
export default Dashboard;