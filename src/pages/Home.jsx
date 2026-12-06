import React from 'react';

// renders the content for the Home page
const Home = () => {
  return (
    <div className="container mt-4">
      <h3 className="mb-4">Welcome to the World of Raspberry Pi</h3>

      <div className="row mt-2">
        <div className="col-md-7 px-3">
          <img
            src="/home.jpg"
            alt="Raspberry Pi"
            className="img-fluid w-100"
          />
        </div>

        <div className="col-md-5 px-3">
          <p>
            Explore the technology behind Raspberry Pi and learn how a small,
            affordable computer has made programming and computing more
            accessible. This website covers the history of Raspberry Pi, the
            person behind its creation and its impact on technology and
            education.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Home;
