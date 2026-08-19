import React from 'react'
import axios from 'axios'

const Dashboard = () => {

    const [user, setUser] = React.useState(null);

    React.useEffect(() => {
        axios.get("http://localhost:8080/user-info", { withCredentials: true })
            .then(response => {
                setUser(response.data);
            })
            .catch(error => {
                console.error("Error fetching user info:", error);
            });
    }, []);
  return (
    <div>
      <h2>Hello, Dashboard!</h2>
        {user ? (
          <div>
            <p>Welcome, {user.name}!</p>
            <p>Your email is: {user.email}</p>
            {user.picture && <img src={user.picture} alt="User profile" referrerPolicy="no-referrer" />}
            {user.avatar_url && <img src={user.avatar_url} alt="User profile" referrerPolicy="no-referrer" width={100} />}
          </div>
        ) : (
          <p>Loading user information...</p>
        )}

    </div>
  )
}

export default Dashboard
