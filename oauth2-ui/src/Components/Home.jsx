import React from 'react'

const Home = () => {

    const googleLogin = () => {
        // window.open("http://localhost:8080/oauth2/authorization/google", "_self");
        window.location.href = "http://localhost:8080/oauth2/authorization/google";
    }

    const gitHubLogin = () => {
        // window.open("http://localhost:8080/oauth2/authorization/github", "_self");
        window.location.href = "http://localhost:8080/oauth2/authorization/github";
    }

  return (
    <div>
      <h2>Welcome to the OAuth 2.0 UI</h2>
      <button onClick={googleLogin}>Login with Google</button>
      <button onClick={gitHubLogin}>Login with GitHub</button>
    </div>
  )
}

export default Home
